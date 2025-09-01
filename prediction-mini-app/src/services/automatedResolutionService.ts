import { ReliableDataSources } from './reliableDataSources';
import axios from 'axios';

export interface ResolutionResult {
  predictionId: number;
  outcome: boolean;
  confidence: number;
  dataSource: string;
  timestamp: number;
  evidence: string;
}

export interface PredictionData {
  id: number;
  title: string;
  category: string;
  oracleCategory: string;
  apiEndpoint: string;
  dataPath: string;
  threshold?: number;
  deadline: number;
}

export class AutomatedResolutionService {
  private dataSources: ReliableDataSources;

  constructor() {
    this.dataSources = new ReliableDataSources();
  }

  /**
   * Resolve a prediction based on real data
   */
  async resolvePrediction(prediction: PredictionData): Promise<ResolutionResult> {
    try {
      console.log(`Resolving prediction ${prediction.id}: ${prediction.title}`);

      let outcome: boolean;
      let confidence: number;
      let evidence: string;
      let dataSource: string;

      switch (prediction.oracleCategory) {
        case 'crypto':
          const cryptoResult = await this.resolveCryptoPrediction(prediction);
          outcome = cryptoResult.outcome;
          confidence = cryptoResult.confidence;
          evidence = cryptoResult.evidence;
          dataSource = cryptoResult.dataSource;
          break;

        case 'football':
          const footballResult = await this.resolveFootballPrediction(prediction);
          outcome = footballResult.outcome;
          confidence = footballResult.confidence;
          evidence = footballResult.evidence;
          dataSource = footballResult.dataSource;
          break;

        case 'farcaster':
          const farcasterResult = await this.resolveFarcasterPrediction(prediction);
          outcome = farcasterResult.outcome;
          confidence = farcasterResult.confidence;
          evidence = farcasterResult.evidence;
          dataSource = farcasterResult.dataSource;
          break;

        case 'defi':
          const defiResult = await this.resolveDeFiPrediction(prediction);
          outcome = defiResult.outcome;
          confidence = defiResult.confidence;
          evidence = defiResult.evidence;
          dataSource = defiResult.dataSource;
          break;

        default:
          throw new Error(`Unknown oracle category: ${prediction.oracleCategory}`);
      }

      return {
        predictionId: prediction.id,
        outcome,
        confidence,
        dataSource,
        timestamp: Date.now(),
        evidence
      };

    } catch (error) {
      console.error(`Failed to resolve prediction ${prediction.id}:`, error);
      throw error;
    }
  }

  /**
   * Resolve crypto price predictions
   */
  private async resolveCryptoPrediction(prediction: PredictionData): Promise<{
    outcome: boolean;
    confidence: number;
    evidence: string;
    dataSource: string;
  }> {
    // Extract crypto symbol from title
    const symbolMatch = prediction.title.match(/Will (\w+) reach \$([\d,]+)/);
    if (!symbolMatch) {
      throw new Error('Could not parse crypto prediction');
    }

    const symbol = symbolMatch[1].toLowerCase();
    const targetPrice = parseFloat(symbolMatch[2].replace(/,/g, ''));
    
    // Get current price from multiple sources for reliability
    const priceData = await this.dataSources.getCryptoPrice(symbol);
    if (!priceData) {
      throw new Error(`Could not fetch price for ${symbol}`);
    }

    const currentPrice = priceData.price;
    const outcome = currentPrice >= targetPrice;
    const confidence = this.calculatePriceConfidence(currentPrice, targetPrice, priceData.source);
    const evidence = `${symbol.toUpperCase()} is currently at $${currentPrice.toLocaleString()}, target was $${targetPrice.toLocaleString()}`;

    return {
      outcome,
      confidence,
      evidence,
      dataSource: priceData.source
    };
  }

  /**
   * Resolve football match predictions
   */
  private async resolveFootballPrediction(prediction: PredictionData): Promise<{
    outcome: boolean;
    confidence: number;
    evidence: string;
    dataSource: string;
  }> {
    // Extract match ID from API endpoint
    const matchIdMatch = prediction.apiEndpoint.match(/matches\/(\d+)/);
    if (!matchIdMatch) {
      throw new Error('Could not extract match ID from API endpoint');
    }

    const matchId = matchIdMatch[1];
    
    // Fetch match result from multiple sources
    const sources = [
      {
        name: 'Football-Data.org',
        endpoint: `https://api.football-data.org/v2/matches/${matchId}`,
        apiKey: process.env.FOOTBALL_DATA_PRO_API_KEY
      },
      {
        name: 'API-Football',
        endpoint: `https://v3.football.api-sports.io/fixtures`,
        apiKey: process.env.RAPIDAPI_KEY || process.env.API_FOOTBALL_KEY
      }
    ];

    let matchData: any = null;
    let dataSource = '';

    for (const source of sources) {
      try {
        const response = await axios.get(source.endpoint, {
          headers: source.name === 'API-Football' 
            ? { 
                'x-rapidapi-key': source.apiKey,
                'x-rapidapi-host': 'v3.football.api-sports.io'
              }
            : source.apiKey ? { 'X-Auth-Token': source.apiKey } : {},
          timeout: 10000
        });
        
        matchData = response.data;
        dataSource = source.name;
        break;
      } catch (error) {
        console.warn(`Failed to fetch from ${source.name}:`, error.message);
        continue;
      }
    }

    if (!matchData) {
      throw new Error('Could not fetch match data from any source');
    }

    // Parse the prediction type and determine outcome
    let outcome: boolean;
    let evidence: string;

    if (prediction.title.includes('win')) {
      // "Will Team A win against Team B?"
      const homeScore = matchData.score?.fullTime?.homeTeam || 0;
      const awayScore = matchData.score?.fullTime?.awayTeam || 0;
      outcome = homeScore > awayScore;
      evidence = `Final score: ${homeScore}-${awayScore}`;
    } else if (prediction.title.includes('goals')) {
      // "Will there be more than X goals?"
      const totalGoals = (matchData.score?.fullTime?.homeTeam || 0) + (matchData.score?.fullTime?.awayTeam || 0);
      const goalThreshold = this.extractGoalThreshold(prediction.title);
      outcome = totalGoals > goalThreshold;
      evidence = `Total goals: ${totalGoals}, threshold: ${goalThreshold}`;
    } else {
      throw new Error('Unknown football prediction type');
    }

    const confidence = 0.95; // High confidence for official match results

    return {
      outcome,
      confidence,
      evidence,
      dataSource
    };
  }

  /**
   * Resolve Farcaster predictions
   */
  private async resolveFarcasterPrediction(prediction: PredictionData): Promise<{
    outcome: boolean;
    confidence: number;
    evidence: string;
    dataSource: string;
  }> {
    // Extract the topic/personality from the title
    const topicMatch = prediction.title.match(/Will (.+?) (?:be mentioned|post about)/);
    if (!topicMatch) {
      throw new Error('Could not parse Farcaster prediction');
    }

    const topic = topicMatch[1].toLowerCase();
    const now = Date.now();
    const deadline = prediction.deadline * 1000;
    const timeWindow = now - deadline;

    // Fetch Farcaster posts from the time window
    const posts = await this.dataSources.getFarcasterTrends();
    const relevantPosts = posts.filter(post => 
      post.timestamp >= deadline && 
      post.timestamp <= now &&
      post.content.toLowerCase().includes(topic)
    );

    let outcome: boolean;
    let evidence: string;
    let confidence: number;

    if (prediction.title.includes('mentioned in 100+')) {
      outcome = relevantPosts.length >= 100;
      evidence = `${topic} was mentioned in ${relevantPosts.length} posts during the prediction period`;
      confidence = Math.min(relevantPosts.length / 100, 1);
    } else if (prediction.title.includes('post about')) {
      // Check if the specific personality posted about the topic
      const personalityMatch = prediction.title.match(/Will (.+?) post about/);
      const personality = personalityMatch?.[1]?.toLowerCase();
      
      if (personality) {
        const personalityPosts = relevantPosts.filter(post => 
          post.author.toLowerCase().includes(personality)
        );
        outcome = personalityPosts.length > 0;
        evidence = outcome 
          ? `${personality} posted about ${topic} during the prediction period`
          : `${personality} did not post about ${topic} during the prediction period`;
        confidence = 0.8;
      } else {
        throw new Error('Could not extract personality from prediction');
      }
    } else {
      throw new Error('Unknown Farcaster prediction type');
    }

    return {
      outcome,
      confidence,
      evidence,
      dataSource: 'Farcaster Hub'
    };
  }

  /**
   * Resolve DeFi predictions
   */
  private async resolveDeFiPrediction(prediction: PredictionData): Promise<{
    outcome: boolean;
    confidence: number;
    evidence: string;
    dataSource: string;
  }> {
    // Extract protocol name from title
    const protocolMatch = prediction.title.match(/Will (.+?) TVL/);
    if (!protocolMatch) {
      throw new Error('Could not parse DeFi prediction');
    }

    const protocol = protocolMatch[1].toLowerCase();
    
    // Get current TVL data
    const protocolData = await this.dataSources.getDeFiProtocolData(protocol);
    if (!protocolData) {
      throw new Error(`Could not fetch TVL data for ${protocol}`);
    }

    const currentTvl = protocolData.tvl || 0;
    const threshold = prediction.threshold || 0;
    
    let outcome: boolean;
    let evidence: string;

    if (prediction.title.includes('increase by 5%')) {
      // Calculate if TVL increased by 5% or more
      const baselineTvl = threshold / 1.05; // Reverse calculate baseline
      const actualIncrease = (currentTvl - baselineTvl) / baselineTvl;
      outcome = actualIncrease >= 0.05;
      evidence = `TVL increased by ${(actualIncrease * 100).toFixed(2)}% (from $${(baselineTvl / 1e9).toFixed(2)}B to $${(currentTvl / 1e9).toFixed(2)}B)`;
    } else {
      // Generic threshold comparison
      outcome = currentTvl >= threshold;
      evidence = `Current TVL: $${(currentTvl / 1e9).toFixed(2)}B, threshold: $${(threshold / 1e9).toFixed(2)}B`;
    }

    const confidence = 0.9; // High confidence for DeFi data

    return {
      outcome,
      confidence,
      evidence,
      dataSource: 'DeFiLlama'
    };
  }

  /**
   * Calculate confidence for price predictions
   */
  private calculatePriceConfidence(currentPrice: number, targetPrice: number, source: string): number {
    const priceDiff = Math.abs(currentPrice - targetPrice) / targetPrice;
    
    // Higher confidence for smaller price differences
    let confidence = Math.max(0.5, 1 - priceDiff);
    
    // Adjust confidence based on data source reliability
    const sourceReliability: { [key: string]: number } = {
      'Binance API': 0.95,
      'Coinbase API': 0.95,
      'CoinGecko Pro': 0.9,
      'CoinGecko Free': 0.8
    };
    
    const sourceConfidence = sourceReliability[source] || 0.8;
    return Math.min(confidence, sourceConfidence);
  }

  /**
   * Extract goal threshold from football prediction title
   */
  private extractGoalThreshold(title: string): number {
    const match = title.match(/more than ([\d.]+) goals/);
    return match ? parseFloat(match[1]) : 2.5;
  }

  /**
   * Validate resolution result
   */
  validateResolution(result: ResolutionResult): boolean {
    return (
      result.predictionId > 0 &&
      typeof result.outcome === 'boolean' &&
      result.confidence >= 0.5 &&
      result.confidence <= 1 &&
      result.dataSource.length > 0 &&
      result.evidence.length > 0 &&
      result.timestamp > 0
    );
  }

  /**
   * Get resolution statistics
   */
  async getResolutionStats(): Promise<{
    totalResolved: number;
    successRate: number;
    averageConfidence: number;
    dataSourceReliability: { [key: string]: number };
  }> {
    // This would typically query a database
    // For now, return mock data
    return {
      totalResolved: 0,
      successRate: 0,
      averageConfidence: 0,
      dataSourceReliability: {}
    };
  }
}
