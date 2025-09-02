import { NeynarAPIClient, Configuration } from '@neynar/nodejs-sdk';

// Create configuration with API key
const config = new Configuration({ 
  apiKey: process.env.NEYNAR_API_KEY || '', 
});

const neynarClient = new NeynarAPIClient(config);

// Example function to test the client
export async function getUserDetails(fid: number = 1): Promise<any> {
  try {
    const { users } = await neynarClient.fetchBulkUsers({ fids: [fid] });
    console.log("User:", users[0]);
    return users[0];
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}

// Main service class for Farcaster integration
export class NeynarService {
  private client: NeynarAPIClient;

  constructor() {
    this.client = neynarClient;
  }

  /**
   * Get trending Farcaster posts
   */
  async getTrendingPosts(limit: number = 50): Promise<any[]> {
    try {
      const { casts } = await this.client.fetchTrendingCasts({ limit });
      return casts;
    } catch (error) {
      console.error('Error fetching trending posts:', error);
      return [];
    }
  }

  /**
   * Get user's recent posts
   */
  async getUserPosts(fid: number, limit: number = 20): Promise<any[]> {
    try {
      const { casts } = await this.client.fetchUserCasts({ fid, limit });
      return casts;
    } catch (error) {
      console.error('Error fetching user posts:', error);
      return [];
    }
  }

  /**
   * Get user profile by FID
   */
  async getUserProfile(fid: number): Promise<any> {
    try {
      const { users } = await this.client.fetchBulkUsers({ fids: [fid] });
      return users[0] || null;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return null;
    }
  }

  /**
   * Search for users by username
   */
  async searchUsers(query: string): Promise<any[]> {
    try {
      const { users } = await this.client.searchUsers({ query });
      return users;
    } catch (error) {
      console.error('Error searching users:', error);
      return [];
    }
  }

  /**
   * Get trending topics and hashtags
   */
  async getTrendingTopics(): Promise<string[]> {
    try {
      const { casts } = await this.client.fetchTrendingCasts({ limit: 100 });
      const topics = new Set<string>();
      
      casts.forEach((cast: any) => {
        const hashtags = cast.text.match(/#\w+/g);
        if (hashtags) {
          hashtags.forEach((tag: string) => topics.add(tag));
        }
      });
      
      return Array.from(topics).slice(0, 20);
    } catch (error) {
      console.error('Error fetching trending topics:', error);
      return [];
    }
  }

  /**
   * Get posts mentioning specific topic
   */
  async getPostsByTopic(topic: string, limit: number = 20): Promise<any[]> {
    try {
      const { casts } = await this.client.fetchTrendingCasts({ limit: 100 });
      return casts.filter((cast: any) => 
        cast.text.toLowerCase().includes(topic.toLowerCase())
      ).slice(0, limit);
    } catch (error) {
      console.error('Error fetching posts by topic:', error);
      return [];
    }
  }
}

// Export the main client and service
export { neynarClient };
export default NeynarService;

