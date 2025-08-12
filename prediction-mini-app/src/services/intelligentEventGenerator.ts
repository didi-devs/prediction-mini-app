import { ReliableDataSources, FarcasterPost, FootballMatch, CryptoPrice } from './reliableDataSources';

export interface IntelligentEvent {
  title: string;
  description: string;
  category: string;
  deadline: number;
  oracleCategory: string;
  dataSource: string;
  apiEndpoint: string;
  dataPath: string;
  threshold?: number;
  confidence: number; // 0-1, how confident we are in the data
}

export class IntelligentEventGenerator {
  private dataSources: ReliableDataSources;

  constructor() {
    this.dataSources = new ReliableDataSources();
  }

  /**
   * Generate Farcaster-related events
   */
  async generateFarcasterEvents(): Promise<IntelligentEvent[]> {
    try {
      const trends = await this.dataSources.getFarcasterTrends();
      const events: IntelligentEvent[] = [];
      const now = Math.floor(Date.now() / 1000);

      // Popular Farcaster personalities and topics
      const personalities = [
        'jesse pollak', 'dwr', 'dan romero', 'varun srinivasan', 'raghu raman',
        'farcaster', 'base', 'coinbase', 'ethereum', 'bitcoin', 'defi'
      ];

      // Analyze trending posts for patterns
      const trendingTopics = this.analyzeTrendingTopics(trends);
      
      for (const topic of trendingTopics.slice(0, 3)) {
        const deadline = now + (24 * 3600); // 24 hours
        
        events.push({
          title: `Will ${topic.name} be mentioned in 100+ Farcaster posts today?`,
          description: `${topic.name} is currently trending on Farcaster with ${topic.mentions} mentions in the last hour. Will this trend continue?`,
          category: 'farcaster',
          deadline,
          oracleCategory: 'farcaster',
          dataSource: 'farcaster-hub',
          apiEndpoint: 'https://hub.farcaster.network/v1/casts',
          dataPath: '$.casts[*].text',
          confidence: Math.min(topic.mentions / 50, 1)
        });
      }

      // Personality-specific predictions
      for (const personality of personalities.slice(0, 2)) {
        const deadline = now + (12 * 3600); // 12 hours
        
        events.push({
          title: `Will ${personality} post about ${this.getRandomTopic()} today?`,
          description: `Predict if ${personality} will mention ${this.getRandomTopic()} in their next Farcaster post.`,
          category: 'farcaster',
          deadline,
          oracleCategory: 'farcaster',
          dataSource: 'farcaster-hub',
          apiEndpoint: 'https://hub.farcaster.network/v1/casts',
          dataPath: '$.casts[*].text',
          confidence: 0.7
        });
      }

      return events;
    } catch (error) {
      console.error('Error generating Farcaster events:', error);
      return [];
    }
  }

  /**
   * Generate crypto events with intelligent price targets
   */
  async generateCryptoEvents(): Promise<IntelligentEvent[]> {
    try {
      const events: IntelligentEvent[] = [];
      const now = Math.floor(Date.now() / 1000);

      // Get current prices for major cryptos
      const cryptos = ['bitcoin', 'ethereum', 'solana', 'base'];
      
      for (const crypto of cryptos) {
        const priceData = await this.dataSources.getCryptoPrice(crypto);
        if (!priceData) continue;

        const currentPrice = priceData.price;
        const volatility = this.calculateVolatility(crypto);
        
        // Generate intelligent price targets based on volatility
        const targets = this.generatePriceTargets(currentPrice, volatility);
        
        for (const target of targets) {
          events.push({
            title: `Will ${crypto.toUpperCase()} reach $${target.price.toLocaleString()} in ${target.timeframe} hours?`,
            description: `${crypto.toUpperCase()} is currently at $${currentPrice.toLocaleString()}. ${target.reason}`,
            category: 'crypto',
            deadline: now + (target.timeframe * 3600),
            oracleCategory: 'crypto',
            dataSource: priceData.source,
            apiEndpoint: this.getCryptoEndpoint(crypto),
            dataPath: this.getCryptoDataPath(crypto),
            threshold: target.price,
            confidence: target.confidence
          });
        }
      }

      return events;
    } catch (error) {
      console.error('Error generating crypto events:', error);
      return [];
    }
  }

  /**
   * Generate football events with intelligent analysis
   */
  async generateFootballEvents(): Promise<IntelligentEvent[]> {
    try {
      const matches = await this.dataSources.getFootballMatches();
      const events: IntelligentEvent[] = [];

      for (const match of matches.slice(0, 3)) {
        const deadline = new Date(match.date).getTime() / 1000;
        const now = Math.floor(Date.now() / 1000);
        
        if (deadline > now + 3600) {
          // Generate multiple types of predictions for each match
          const predictions = this.generateMatchPredictions(match);
          
          for (const prediction of predictions) {
            events.push({
              title: prediction.title,
              description: prediction.description,
              category: 'football',
              deadline,
              oracleCategory: 'football',
              dataSource: 'football-data',
              apiEndpoint: `https://api.football-data.org/v2/matches/${match.id}`,
              dataPath: prediction.dataPath,
              confidence: prediction.confidence
            });
          }
        }
      }

      return events;
    } catch (error) {
      console.error('Error generating football events:', error);
      return [];
    }
  }

  /**
   * Generate DeFi events with intelligent analysis
   */
  async generateDeFiEvents(): Promise<IntelligentEvent[]> {
    try {
      const events: IntelligentEvent[] = [];
      const now = Math.floor(Date.now() / 1000);

      const protocols = [
        { name: 'Uniswap', symbol: 'UNI' },
        { name: 'Aave', symbol: 'AAVE' },
        { name: 'Compound', symbol: 'COMP' },
        { name: 'Base', symbol: 'BASE' }
      ];

      for (const protocol of protocols) {
        const protocolData = await this.dataSources.getDeFiProtocolData(protocol.name.toLowerCase());
        if (!protocolData) continue;

        const currentTvl = protocolData.tvl || 0;
        const tvlChange = protocolData.change_1d || 0;
        
        // Generate intelligent predictions based on recent performance
        const predictions = this.generateDeFiPredictions(protocol, currentTvl, tvlChange);
        
        for (const prediction of predictions) {
          events.push({
            title: prediction.title,
            description: prediction.description,
            category: 'defi',
            deadline: now + (24 * 3600),
            oracleCategory: 'defi',
            dataSource: 'defillama',
            apiEndpoint: `https://api.llama.fi/protocol/${protocol.name.toLowerCase()}`,
            dataPath: '$.tvl',
            threshold: prediction.threshold,
            confidence: prediction.confidence
          });
        }
      }

      return events;
    } catch (error) {
      console.error('Error generating DeFi events:', error);
      return [];
    }
  }

  /**
   * Generate all types of events
   */
  async generateAllEvents(): Promise<IntelligentEvent[]> {
    const [farcasterEvents, cryptoEvents, footballEvents, defiEvents] = await Promise.all([
      this.generateFarcasterEvents(),
      this.generateCryptoEvents(),
      this.generateFootballEvents(),
      this.generateDeFiEvents()
    ]);

    // Sort by confidence and return top events
    const allEvents = [...farcasterEvents, ...cryptoEvents, ...footballEvents, ...defiEvents];
    return allEvents
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 10); // Return top 10 most confident events
  }

  /**
   * Analyze trending topics from Farcaster posts
   */
  private analyzeTrendingTopics(posts: FarcasterPost[]): Array<{ name: string; mentions: number }> {
    const topics: { [key: string]: number } = {};
    
    for (const post of posts) {
      const words = post.content.toLowerCase().split(/\s+/);
      for (const word of words) {
        if (word.length > 3 && !this.isCommonWord(word)) {
          topics[word] = (topics[word] || 0) + 1;
        }
      }
    }

    return Object.entries(topics)
      .map(([name, mentions]) => ({ name, mentions }))
      .sort((a, b) => b.mentions - a.mentions)
      .slice(0, 5);
  }

  /**
   * Calculate volatility for a crypto asset
   */
  private calculateVolatility(crypto: string): number {
    // Simplified volatility calculation
    const volatilities: { [key: string]: number } = {
      bitcoin: 0.02,
      ethereum: 0.03,
      solana: 0.05,
      base: 0.04
    };
    return volatilities[crypto] || 0.03;
  }

  /**
   * Generate intelligent price targets
   */
  private generatePriceTargets(currentPrice: number, volatility: number): Array<{
    price: number;
    timeframe: number;
    reason: string;
    confidence: number;
  }> {
    const targets = [];
    
    // Short-term target (4-8 hours)
    const shortTermChange = (Math.random() - 0.5) * volatility * 2;
    targets.push({
      price: currentPrice * (1 + shortTermChange),
      timeframe: 6,
      reason: `Based on recent market volatility and momentum.`,
      confidence: 0.6
    });

    // Medium-term target (12-24 hours)
    const mediumTermChange = (Math.random() - 0.5) * volatility * 3;
    targets.push({
      price: currentPrice * (1 + mediumTermChange),
      timeframe: 18,
      reason: `Considering broader market trends and technical levels.`,
      confidence: 0.5
    });

    return targets;
  }

  /**
   * Generate match predictions
   */
  private generateMatchPredictions(match: FootballMatch): Array<{
    title: string;
    description: string;
    dataPath: string;
    confidence: number;
  }> {
    return [
      {
        title: `Will ${match.homeTeam} win against ${match.awayTeam}?`,
        description: `${match.homeTeam} vs ${match.awayTeam} in ${match.competition}. Predict the match outcome.`,
        dataPath: '$.score.fullTime.homeTeam',
        confidence: 0.8
      },
      {
        title: `Will there be more than 2.5 goals in ${match.homeTeam} vs ${match.awayTeam}?`,
        description: `Predict if this match will be high-scoring.`,
        dataPath: '$.score.fullTime',
        confidence: 0.6
      }
    ];
  }

  /**
   * Generate DeFi predictions
   */
  private generateDeFiPredictions(protocol: { name: string; symbol: string }, currentTvl: number, tvlChange: number): Array<{
    title: string;
    description: string;
    threshold: number;
    confidence: number;
  }> {
    const predictions = [];
    
    // TVL growth prediction
    const growthTarget = currentTvl * (1 + (tvlChange > 0 ? 0.05 : 0.02));
    predictions.push({
      title: `Will ${protocol.name} TVL increase by 5% in 24 hours?`,
      description: `${protocol.name} currently has $${(currentTvl / 1e9).toFixed(2)}B in TVL.`,
      threshold: growthTarget,
      confidence: 0.7
    });

    return predictions;
  }

  /**
   * Get random topic for Farcaster predictions
   */
  private getRandomTopic(): string {
    const topics = [
      'Pectra', 'Base', 'Ethereum', 'DeFi', 'NFTs', 'Layer 2s', 
      'Regulation', 'Adoption', 'Scaling', 'Privacy'
    ];
    return topics[Math.floor(Math.random() * topics.length)];
  }

  /**
   * Check if word is common
   */
  private isCommonWord(word: string): boolean {
    const commonWords = ['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how', 'man', 'new', 'now', 'old', 'see', 'two', 'way', 'who', 'boy', 'did', 'its', 'let', 'put', 'say', 'she', 'too', 'use'];
    return commonWords.includes(word);
  }

  /**
   * Get crypto endpoint
   */
  private getCryptoEndpoint(crypto: string): string {
    return `https://api.coingecko.com/api/v3/simple/price?ids=${crypto}&vs_currencies=usd`;
  }

  /**
   * Get crypto data path
   */
  private getCryptoDataPath(crypto: string): string {
    return `$.${crypto}.usd`;
  }

  /**
   * Validate event data
   */
  validateEvent(event: IntelligentEvent): boolean {
    const now = Math.floor(Date.now() / 1000);
    
    return (
      event.title.length > 0 &&
      event.description.length > 0 &&
      event.category.length > 0 &&
      event.deadline > now &&
      event.oracleCategory.length > 0 &&
      event.dataSource.length > 0 &&
      event.apiEndpoint.length > 0 &&
      event.dataPath.length > 0 &&
      event.confidence >= 0.3 // Minimum confidence threshold
    );
  }
}
