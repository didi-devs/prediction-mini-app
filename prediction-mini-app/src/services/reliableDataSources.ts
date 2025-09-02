import axios from 'axios';

export interface DataSource {
  name: string;
  endpoint: string;
  apiKey?: string;
  fallback?: string;
  reliability: 'high' | 'medium' | 'low';
}

export interface CryptoPrice {
  symbol: string;
  price: number;
  timestamp: number;
  source: string;
}

export interface FootballMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  competition: string;
  date: string;
  status: string;
  result?: string;
}

export interface FarcasterPost {
  id: string;
  author: string;
  content: string;
  timestamp: number;
  likes: number;
  recasts: number;
  replies: number;
}

export class ReliableDataSources {
  private sources: { [key: string]: DataSource[] } = {
    crypto: [
      {
        name: 'CoinGecko Pro',
        endpoint: 'https://api.coingecko.com/api/v3',
        apiKey: process.env.COINGECKO_PRO_API_KEY,
        reliability: 'high'
      },
      {
        name: 'Binance API',
        endpoint: 'https://api.binance.com/api/v3',
        reliability: 'high'
      },
      {
        name: 'Coinbase API',
        endpoint: 'https://api.coinbase.com/v2',
        reliability: 'high'
      },
      {
        name: 'CoinGecko Free',
        endpoint: 'https://api.coingecko.com/api/v3',
        reliability: 'medium'
      }
    ],
    football: [
      {
        name: 'Football-Data.org Pro',
        endpoint: 'https://api.football-data.org/v2',
        apiKey: process.env.FOOTBALL_DATA_PRO_API_KEY,
        reliability: 'high'
      },
      {
        name: 'API-Football',
        endpoint: 'https://v3.football.api-sports.io',
        apiKey: process.env.RAPIDAPI_KEY || process.env.API_FOOTBALL_KEY,
        reliability: 'high'
      },
      {
        name: 'Football-Data.org Free',
        endpoint: 'https://api.football-data.org/v2',
        apiKey: process.env.FOOTBALL_DATA_FREE_API_KEY,
        reliability: 'medium'
      }
    ],
    farcaster: [
      {
        name: 'Farcaster Hub',
        endpoint: 'https://hub.farcaster.network',
        reliability: 'high'
      },
      {
        name: 'Neynar API',
        endpoint: 'https://api.neynar.com',
        apiKey: process.env.NEYNAR_API_KEY,
        reliability: 'high'
      },
      {
        name: 'Airstack API',
        endpoint: 'https://api.airstack.xyz',
        apiKey: process.env.AIRSTACK_API_KEY,
        reliability: 'high'
      }
    ],
    defi: [
      {
        name: 'DeFiLlama',
        endpoint: 'https://api.llama.fi',
        reliability: 'high'
      },
      {
        name: 'CoinGecko DeFi',
        endpoint: 'https://api.coingecko.com/api/v3',
        reliability: 'medium'
      }
    ]
  };

  /**
   * Get crypto price with fallback
   */
  async getCryptoPrice(symbol: string): Promise<CryptoPrice | null> {
    const sources = this.sources.crypto;
    
    for (const source of sources) {
      try {
        let price: number;
        
        switch (source.name) {
          case 'Binance API':
            const binanceResponse = await axios.get(`${source.endpoint}/ticker/price`, {
              params: { symbol: `${symbol}USDT` }
            });
            price = parseFloat(binanceResponse.data.price);
            break;
            
          case 'Coinbase API':
            const coinbaseResponse = await axios.get(`${source.endpoint}/prices/${symbol}-USD/spot`);
            price = parseFloat(coinbaseResponse.data.data.amount);
            break;
            
          case 'CoinGecko Pro':
          case 'CoinGecko Free':
            const coingeckoResponse = await axios.get(`${source.endpoint}/simple/price`, {
              params: {
                ids: symbol.toLowerCase(),
                vs_currencies: 'usd'
              },
              headers: source.apiKey ? { 'X-CG-Pro-API-Key': source.apiKey } : {}
            });
            price = coingeckoResponse.data[symbol.toLowerCase()].usd;
            break;
            
          default:
            continue;
        }
        
        return {
          symbol,
          price,
          timestamp: Date.now(),
          source: source.name
        };
      } catch (error) {
        console.warn(`Failed to fetch from ${source.name}:`, error.message);
        continue;
      }
    }
    
    return null;
  }

  /**
   * Get football matches with fallback
   */
  async getFootballMatches(): Promise<FootballMatch[]> {
    const sources = this.sources.football;
    
    for (const source of sources) {
      try {
        let matches: any[];
        
        switch (source.name) {
          case 'Football-Data.org Pro':
          case 'Football-Data.org Free':
            const response = await axios.get(`${source.endpoint}/matches`, {
              headers: { 'X-Auth-Token': source.apiKey || '' },
              params: {
                dateFrom: new Date().toISOString().split('T')[0],
                dateTo: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                status: 'SCHEDULED'
              }
            });
            matches = response.data.matches;
            break;
            
          case 'API-Football':
            const apiFootballResponse = await axios.get(`${source.endpoint}/fixtures`, {
              headers: { 
                'x-rapidapi-key': source.apiKey,
                'x-rapidapi-host': 'v3.football.api-sports.io'
              },
              params: {
                league: '39', // Premier League
                season: '2024',
                next: '10'
              }
            });
            matches = apiFootballResponse.data.response;
            break;
            
          default:
            continue;
        }
        
        return matches.map((match: any) => ({
          id: match.id,
          homeTeam: match.homeTeam?.name || match.teams?.home?.name,
          awayTeam: match.awayTeam?.name || match.teams?.away?.name,
          competition: match.competition?.name || 'Unknown',
          date: match.utcDate || match.fixture?.date,
          status: match.status,
          result: match.score?.fullTime ? `${match.score.fullTime.homeTeam}-${match.score.fullTime.awayTeam}` : undefined
        }));
      } catch (error) {
        console.warn(`Failed to fetch from ${source.name}:`, error.message);
        continue;
      }
    }
    
    return [];
  }

  /**
   * Get Farcaster posts and trends
   */
  async getFarcasterTrends(): Promise<FarcasterPost[]> {
    const sources = this.sources.farcaster;
    
    for (const source of sources) {
      try {
        let posts: any[];
        
        switch (source.name) {
          case 'Neynar API':
            const neynarResponse = await axios.get(`${source.endpoint}/v2/farcaster/feed`, {
              headers: { 'api_key': source.apiKey },
              params: {
                feed_type: 'filter',
                filter: 'trending',
                limit: 50
              }
            });
            posts = neynarResponse.data.casts;
            break;
            
          case 'Airstack API':
            const airstackResponse = await axios.post(`${source.endpoint}/graphql`, {
              query: `
                query TrendingPosts {
                  FarcasterCasts(
                    input: {
                      filter: {
                        engagementCount: {_gte: 10}
                      }
                      order: {engagementCount: DESC}
                      limit: 50
                    }
                  ) {
                    Cast {
                      hash
                      text
                      author {
                        profileName
                      }
                      engagementCount
                      timestamp
                    }
                  }
                }
              `
            }, {
              headers: { 'Authorization': source.apiKey }
            });
            posts = airstackResponse.data.data.FarcasterCasts.Cast;
            break;
            
          default:
            continue;
        }
        
        return posts.map((post: any) => ({
          id: post.hash || post.id,
          author: post.author?.profileName || post.author,
          content: post.text || post.content,
          timestamp: post.timestamp || Date.now(),
          likes: post.reactions?.likes || 0,
          recasts: post.reactions?.recasts || 0,
          replies: post.reactions?.replies || 0
        }));
      } catch (error) {
        console.warn(`Failed to fetch from ${source.name}:`, error.message);
        continue;
      }
    }
    
    return [];
  }

  /**
   * Get DeFi protocol data
   */
  async getDeFiProtocolData(protocol: string): Promise<any> {
    const sources = this.sources.defi;
    
    for (const source of sources) {
      try {
        switch (source.name) {
          case 'DeFiLlama':
            const response = await axios.get(`${source.endpoint}/protocol/${protocol}`);
            return response.data;
            
          case 'CoinGecko DeFi':
            const coingeckoResponse = await axios.get(`${source.endpoint}/global/decentralized_finance_defi`);
            return coingeckoResponse.data;
            
          default:
            continue;
        }
      } catch (error) {
        console.warn(`Failed to fetch from ${source.name}:`, error.message);
        continue;
      }
    }
    
    return null;
  }

  /**
   * Validate data reliability
   */
  validateData(data: any, source: string): boolean {
    // Add validation logic based on source
    switch (source) {
      case 'crypto':
        return data && typeof data.price === 'number' && data.price > 0;
      case 'football':
        return data && data.homeTeam && data.awayTeam && data.date;
      case 'farcaster':
        return data && data.author && data.content;
      default:
        return !!data;
    }
  }

  /**
   * Get data source health status
   */
  async getSourceHealth(): Promise<{ [key: string]: boolean }> {
    const health: { [key: string]: boolean } = {};
    
    for (const [category, sources] of Object.entries(this.sources)) {
      health[category] = false;
      
      for (const source of sources) {
        try {
          // Quick health check
          await axios.get(source.endpoint, { timeout: 5000 });
          health[category] = true;
          break;
        } catch (error) {
          continue;
        }
      }
    }
    
    return health;
  }
}
