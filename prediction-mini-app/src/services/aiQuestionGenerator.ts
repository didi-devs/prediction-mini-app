import { ReliableDataSources } from './reliableDataSources';

export interface AIQuestion {
  title: string;
  description: string;
  category: string;
  deadline: number;
  oracleCategory: string;
  dataSource: string;
  apiEndpoint: string;
  dataPath: string;
  threshold?: number;
  confidence: number;
  aiGenerated: boolean;
}

export class AIQuestionGenerator {
  private dataSources: ReliableDataSources;

  constructor() {
    this.dataSources = new ReliableDataSources();
  }

  /**
   * Generate Farcaster community questions using AI patterns
   */
  async generateFarcasterQuestions(): Promise<AIQuestion[]> {
    const questions: AIQuestion[] = [];
    const now = Math.floor(Date.now() / 1000);

    // Popular Farcaster personalities and topics
    const personalities = [
      'jesse pollak', 'dwr', 'dan romero', 'varun srinivasan', 'raghu raman',
      'farcaster', 'base', 'coinbase', 'ethereum', 'bitcoin', 'defi'
    ];

    const topics = [
      'Pectra', 'Base', 'Ethereum', 'DeFi', 'NFTs', 'Layer 2s', 
      'Regulation', 'Adoption', 'Scaling', 'Privacy', 'ZkSync', 'Arbitrum'
    ];

    // Generate personality-specific questions
    for (const personality of personalities.slice(0, 3)) {
      const randomTopic = topics[Math.floor(Math.random() * topics.length)];
      const deadline = now + (12 * 3600); // 12 hours
      
      questions.push({
        title: `Will ${personality} post about ${randomTopic} today?`,
        description: `Predict if ${personality} will mention ${randomTopic} in their next Farcaster post.`,
        category: 'farcaster',
        deadline,
        oracleCategory: 'farcaster',
        dataSource: 'farcaster-hub',
        apiEndpoint: 'https://hub.farcaster.network/v1/casts',
        dataPath: '$.casts[*].text',
        confidence: 0.8,
        aiGenerated: true
      });
    }

    // Generate trending topic questions
    for (const topic of topics.slice(0, 2)) {
      const deadline = now + (24 * 3600); // 24 hours
      
      questions.push({
        title: `Will ${topic} be mentioned in 50+ Farcaster posts today?`,
        description: `${topic} is a trending topic in the crypto community. Will it gain traction on Farcaster?`,
        category: 'farcaster',
        deadline,
        oracleCategory: 'farcaster',
        dataSource: 'farcaster-hub',
        apiEndpoint: 'https://hub.farcaster.network/v1/casts',
        dataPath: '$.casts[*].text',
        confidence: 0.7,
        aiGenerated: true
      });
    }

    return questions;
  }

  /**
   * Generate crypto questions using AI patterns and minimal API calls
   */
  async generateCryptoQuestions(): Promise<AIQuestion[]> {
    const questions: AIQuestion[] = [];
    const now = Math.floor(Date.now() / 1000);

    // Major cryptocurrencies with current price ranges
    const cryptos = [
      { symbol: 'bitcoin', name: 'Bitcoin', currentRange: [40000, 50000] },
      { symbol: 'ethereum', name: 'Ethereum', currentRange: [2000, 3000] },
      { symbol: 'solana', name: 'Solana', currentRange: [80, 120] },
      { symbol: 'base', name: 'Base', currentRange: [0.5, 2] }
    ];

    // Generate price prediction questions
    for (const crypto of cryptos) {
      const currentPrice = crypto.currentRange[0] + Math.random() * (crypto.currentRange[1] - crypto.currentRange[0]);
      const targetPrice = currentPrice * (1 + (Math.random() - 0.5) * 0.2); // ±10% variation
      const timeframe = [6, 12, 24][Math.floor(Math.random() * 3)]; // 6, 12, or 24 hours
      
      questions.push({
        title: `Will ${crypto.name} reach $${targetPrice.toFixed(2)} in ${timeframe} hours?`,
        description: `${crypto.name} is currently around $${currentPrice.toFixed(2)}. Predict if it will reach $${targetPrice.toFixed(2)} within ${timeframe} hours.`,
        category: 'crypto',
        deadline: now + (timeframe * 3600),
        oracleCategory: 'crypto',
        dataSource: 'coingecko-free',
        apiEndpoint: `https://api.coingecko.com/api/v3/simple/price?ids=${crypto.symbol}&vs_currencies=usd`,
        dataPath: `$.${crypto.symbol}.usd`,
        threshold: targetPrice,
        confidence: 0.6,
        aiGenerated: true
      });
    }

    // Generate market sentiment questions
    const sentimentQuestions = [
      {
        title: 'Will Bitcoin outperform Ethereum in the next 24 hours?',
        description: 'Compare the 24-hour price performance of Bitcoin vs Ethereum.',
        timeframe: 24
      },
      {
        title: 'Will the total crypto market cap increase by 5% in 12 hours?',
        description: 'Predict if the overall crypto market will see significant growth.',
        timeframe: 12
      }
    ];

    for (const question of sentimentQuestions) {
      questions.push({
        title: question.title,
        description: question.description,
        category: 'crypto',
        deadline: now + (question.timeframe * 3600),
        oracleCategory: 'crypto',
        dataSource: 'coingecko-free',
        apiEndpoint: 'https://api.coingecko.com/api/v3/global',
        dataPath: '$.data.total_market_cap.usd',
        confidence: 0.5,
        aiGenerated: true
      });
    }

    return questions;
  }

  /**
   * Generate DeFi questions using AI patterns
   */
  async generateDeFiQuestions(): Promise<AIQuestion[]> {
    const questions: AIQuestion[] = [];
    const now = Math.floor(Date.now() / 1000);

    const protocols = [
      { name: 'Uniswap', symbol: 'UNI', tvlRange: [2, 5] }, // Billions
      { name: 'Aave', symbol: 'AAVE', tvlRange: [1, 3] },
      { name: 'Compound', symbol: 'COMP', tvlRange: [0.5, 2] },
      { name: 'Base', symbol: 'BASE', tvlRange: [0.1, 1] }
    ];

    // Generate TVL prediction questions
    for (const protocol of protocols) {
      const currentTvl = protocol.tvlRange[0] + Math.random() * (protocol.tvlRange[1] - protocol.tvlRange[0]);
      const targetTvl = currentTvl * (1 + (Math.random() * 0.1)); // 0-10% increase
      
      questions.push({
        title: `Will ${protocol.name} TVL increase by 5% in 24 hours?`,
        description: `${protocol.name} currently has around $${currentTvl.toFixed(1)}B in TVL. Predict if it will grow by 5% in 24 hours.`,
        category: 'defi',
        deadline: now + (24 * 3600),
        oracleCategory: 'defi',
        dataSource: 'defillama',
        apiEndpoint: `https://api.llama.fi/protocol/${protocol.name.toLowerCase()}`,
        dataPath: '$.tvl',
        threshold: currentTvl * 1.05,
        confidence: 0.7,
        aiGenerated: true
      });
    }

    // Generate protocol comparison questions
    questions.push({
      title: 'Will Uniswap have more daily volume than Aave in the next 24 hours?',
      description: 'Compare the daily trading volume between Uniswap and Aave protocols.',
      category: 'defi',
      deadline: now + (24 * 3600),
      oracleCategory: 'defi',
      dataSource: 'defillama',
      apiEndpoint: 'https://api.llama.fi/protocols',
      dataPath: '$.protocols[*]',
      confidence: 0.6,
      aiGenerated: true
    });

    return questions;
  }

  /**
   * Generate sports questions using AI patterns
   */
  async generateSportsQuestions(): Promise<AIQuestion[]> {
    const questions: AIQuestion[] = [];
    const now = Math.floor(Date.now() / 1000);

    // Popular teams and competitions
    const matches = [
      { home: 'Manchester United', away: 'Liverpool', competition: 'Premier League' },
      { home: 'Arsenal', away: 'Chelsea', competition: 'Premier League' },
      { home: 'Barcelona', away: 'Real Madrid', competition: 'La Liga' },
      { home: 'Bayern Munich', away: 'Borussia Dortmund', competition: 'Bundesliga' }
    ];

    // Generate match outcome questions
    for (const match of matches.slice(0, 2)) {
      const deadline = now + (24 * 3600); // 24 hours
      
      questions.push({
        title: `Will ${match.home} win against ${match.away}?`,
        description: `${match.home} vs ${match.away} in ${match.competition}. Predict the match outcome.`,
        category: 'football',
        deadline,
        oracleCategory: 'football',
        dataSource: 'football-data-free',
        apiEndpoint: 'https://api.football-data.org/v2/matches',
        dataPath: '$.matches[*].score.fullTime',
        confidence: 0.8,
        aiGenerated: true
      });

      questions.push({
        title: `Will there be more than 2.5 goals in ${match.home} vs ${match.away}?`,
        description: `Predict if this ${match.competition} match will be high-scoring.`,
        category: 'football',
        deadline,
        oracleCategory: 'football',
        dataSource: 'football-data-free',
        apiEndpoint: 'https://api.football-data.org/v2/matches',
        dataPath: '$.matches[*].score.fullTime',
        confidence: 0.6,
        aiGenerated: true
      });
    }

    return questions;
  }

  /**
   * Generate all types of questions
   */
  async generateAllQuestions(): Promise<AIQuestion[]> {
    const [farcasterQuestions, cryptoQuestions, defiQuestions, sportsQuestions] = await Promise.all([
      this.generateFarcasterQuestions(),
      this.generateCryptoQuestions(),
      this.generateDeFiQuestions(),
      this.generateSportsQuestions()
    ]);

    // Combine and sort by confidence
    const allQuestions = [...farcasterQuestions, ...cryptoQuestions, ...defiQuestions, ...sportsQuestions];
    return allQuestions
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 15); // Return top 15 most confident questions
  }

  /**
   * Generate questions for a specific category
   */
  async generateQuestionsByCategory(category: string): Promise<AIQuestion[]> {
    switch (category.toLowerCase()) {
      case 'farcaster':
        return await this.generateFarcasterQuestions();
      case 'crypto':
        return await this.generateCryptoQuestions();
      case 'defi':
        return await this.generateDeFiQuestions();
      case 'football':
        return await this.generateSportsQuestions();
      default:
        return await this.generateAllQuestions();
    }
  }

  /**
   * Validate question data
   */
  validateQuestion(question: AIQuestion): boolean {
    const now = Math.floor(Date.now() / 1000);
    
    return (
      question.title.length > 0 &&
      question.description.length > 0 &&
      question.category.length > 0 &&
      question.deadline > now &&
      question.oracleCategory.length > 0 &&
      question.dataSource.length > 0 &&
      question.apiEndpoint.length > 0 &&
      question.dataPath.length > 0 &&
      question.confidence >= 0.3 &&
      question.aiGenerated === true
    );
  }

  /**
   * Get question statistics
   */
  getQuestionStats(): {
    totalGenerated: number;
    categories: { [key: string]: number };
    averageConfidence: number;
  } {
    // This would track statistics over time
    return {
      totalGenerated: 0,
      categories: {
        farcaster: 0,
        crypto: 0,
        defi: 0,
        football: 0
      },
      averageConfidence: 0.7
    };
  }
}
