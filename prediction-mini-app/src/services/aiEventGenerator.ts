import axios from 'axios';

export interface EventData {
  title: string;
  description: string;
  category: string;
  deadline: number;
  oracleCategory: string;
  dataSource: string;
  apiEndpoint: string;
  dataPath: string;
  threshold?: number;
}

export interface FootballMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  competition: string;
  date: string;
  status: string;
}

export interface CryptoData {
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
}

export class AIEventGenerator {
  private footballApiKey: string;
  private cryptoApiKey: string;

  constructor() {
    this.footballApiKey = process.env.FOOTBALL_API_KEY || '';
    this.cryptoApiKey = process.env.COINGECKO_API_KEY || '';
  }

  /**
   * Generate football prediction events
   */
  async generateFootballEvents(): Promise<EventData[]> {
    try {
      const matches = await this.getUpcomingMatches();
      const events: EventData[] = [];

      for (const match of matches.slice(0, 5)) { // Limit to 5 events
        const deadline = new Date(match.date).getTime() / 1000;
        const now = Math.floor(Date.now() / 1000);
        
        if (deadline > now + 3600) { // Only events more than 1 hour away
          events.push({
            title: `Will ${match.homeTeam} win against ${match.awayTeam}?`,
            description: `${match.homeTeam} vs ${match.awayTeam} in ${match.competition}. Predict if the home team will win.`,
            category: 'football',
            deadline: deadline,
            oracleCategory: 'football',
            dataSource: 'football-api',
            apiEndpoint: `https://api.football-data.org/v2/matches/${match.id}`,
            dataPath: '$.status'
          });
        }
      }

      return events;
    } catch (error) {
      console.error('Error generating football events:', error);
      return [];
    }
  }

  /**
   * Generate crypto prediction events
   */
  async generateCryptoEvents(): Promise<EventData[]> {
    try {
      const cryptoData = await this.getCryptoData();
      const events: EventData[] = [];
      const now = Math.floor(Date.now() / 1000);

      // Bitcoin price predictions
      const btcData = cryptoData.find(c => c.symbol === 'BTC');
      if (btcData) {
        const currentPrice = btcData.price;
        const priceTargets = [
          { target: currentPrice * 1.05, timeframe: 24, label: '5% higher' },
          { target: currentPrice * 1.10, timeframe: 48, label: '10% higher' },
          { target: currentPrice * 0.95, timeframe: 24, label: '5% lower' }
        ];

        for (const target of priceTargets) {
          events.push({
            title: `Will Bitcoin reach $${target.target.toFixed(0)} in ${target.timeframe} hours?`,
            description: `Bitcoin is currently at $${currentPrice.toFixed(0)}. Predict if it will reach $${target.target.toFixed(0)} within ${target.timeframe} hours.`,
            category: 'crypto',
            deadline: now + (target.timeframe * 3600),
            oracleCategory: 'crypto',
            dataSource: 'coingecko',
            apiEndpoint: 'https://api.coingecko.com/api/v3/simple/price',
            dataPath: '$.bitcoin.usd',
            threshold: target.target
          });
        }
      }

      // Ethereum predictions
      const ethData = cryptoData.find(c => c.symbol === 'ETH');
      if (ethData) {
        const currentPrice = ethData.price;
        events.push({
          title: `Will Ethereum hit $${(currentPrice * 1.08).toFixed(0)} in 24 hours?`,
          description: `Ethereum is currently at $${currentPrice.toFixed(0)}. Predict if it will reach $${(currentPrice * 1.08).toFixed(0)} within 24 hours.`,
          category: 'crypto',
          deadline: now + (24 * 3600),
          oracleCategory: 'crypto',
          dataSource: 'coingecko',
          apiEndpoint: 'https://api.coingecko.com/api/v3/simple/price',
          dataPath: '$.ethereum.usd',
          threshold: currentPrice * 1.08
        });
      }

      return events;
    } catch (error) {
      console.error('Error generating crypto events:', error);
      return [];
    }
  }

  /**
   * Generate DeFi prediction events
   */
  async generateDeFiEvents(): Promise<EventData[]> {
    try {
      const events: EventData[] = [];
      const now = Math.floor(Date.now() / 1000);

      // TVL predictions for major protocols
      const protocols = [
        { name: 'Uniswap', symbol: 'UNI', endpoint: 'https://api.llama.fi/protocol/uniswap' },
        { name: 'Aave', symbol: 'AAVE', endpoint: 'https://api.llama.fi/protocol/aave' },
        { name: 'Compound', symbol: 'COMP', endpoint: 'https://api.llama.fi/protocol/compound' }
      ];

      for (const protocol of protocols) {
        const currentTvl = await this.getProtocolTVL(protocol.endpoint);
        if (currentTvl > 0) {
          events.push({
            title: `Will ${protocol.name} TVL increase by 5% in 24 hours?`,
            description: `${protocol.name} currently has $${(currentTvl / 1e9).toFixed(2)}B in TVL. Predict if it will increase by 5% in 24 hours.`,
            category: 'defi',
            deadline: now + (24 * 3600),
            oracleCategory: 'defi',
            dataSource: 'defillama',
            apiEndpoint: protocol.endpoint,
            dataPath: '$.tvl',
            threshold: currentTvl * 1.05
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
  async generateAllEvents(): Promise<EventData[]> {
    const [footballEvents, cryptoEvents, defiEvents] = await Promise.all([
      this.generateFootballEvents(),
      this.generateCryptoEvents(),
      this.generateDeFiEvents()
    ]);

    return [...footballEvents, ...cryptoEvents, ...defiEvents];
  }

  /**
   * Get upcoming football matches
   */
  private async getUpcomingMatches(): Promise<FootballMatch[]> {
    try {
      const response = await axios.get(
        'https://api.football-data.org/v2/matches',
        {
          headers: {
            'X-Auth-Token': this.footballApiKey
          },
          params: {
            dateFrom: new Date().toISOString().split('T')[0],
            dateTo: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'SCHEDULED'
          }
        }
      );

      return response.data.matches.map((match: any) => ({
        id: match.id,
        homeTeam: match.homeTeam.name,
        awayTeam: match.awayTeam.name,
        competition: match.competition.name,
        date: match.utcDate,
        status: match.status
      }));
    } catch (error) {
      console.error('Error fetching football matches:', error);
      return [];
    }
  }

  /**
   * Get crypto market data
   */
  private async getCryptoData(): Promise<CryptoData[]> {
    try {
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/coins/markets',
        {
          params: {
            vs_currency: 'usd',
            ids: 'bitcoin,ethereum,binancecoin',
            order: 'market_cap_desc',
            per_page: 10,
            page: 1,
            sparkline: false
          }
        }
      );

      return response.data.map((coin: any) => ({
        symbol: coin.symbol.toUpperCase(),
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h,
        marketCap: coin.market_cap
      }));
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      return [];
    }
  }

  /**
   * Get protocol TVL
   */
  private async getProtocolTVL(endpoint: string): Promise<number> {
    try {
      const response = await axios.get(endpoint);
      return response.data.tvl || 0;
    } catch (error) {
      console.error('Error fetching protocol TVL:', error);
      return 0;
    }
  }

  /**
   * Validate event data
   */
  validateEvent(event: EventData): boolean {
    const now = Math.floor(Date.now() / 1000);
    
    return (
      event.title.length > 0 &&
      event.description.length > 0 &&
      event.category.length > 0 &&
      event.deadline > now &&
      event.oracleCategory.length > 0 &&
      event.dataSource.length > 0 &&
      event.apiEndpoint.length > 0 &&
      event.dataPath.length > 0
    );
  }

  /**
   * Generate AI-powered event title
   */
  generateAITitle(category: string, data: any): string {
    const templates = {
      football: [
        `Will ${data.homeTeam} win against ${data.awayTeam}?`,
        `Will ${data.homeTeam} score more than 2 goals?`,
        `Will ${data.awayTeam} keep a clean sheet?`
      ],
      crypto: [
        `Will ${data.symbol} reach $${data.target}?`,
        `Will ${data.symbol} increase by ${data.percentage}%?`,
        `Will ${data.symbol} outperform Bitcoin today?`
      ],
      defi: [
        `Will ${data.protocol} TVL increase by ${data.percentage}%?`,
        `Will ${data.protocol} have more than ${data.threshold} users?`,
        `Will ${data.protocol} launch a new feature?`
      ]
    };

    const categoryTemplates = templates[category as keyof typeof templates] || templates.crypto;
    return categoryTemplates[Math.floor(Math.random() * categoryTemplates.length)];
  }
}
