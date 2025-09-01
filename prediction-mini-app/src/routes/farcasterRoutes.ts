import express from 'express';
import { NeynarService } from '../services/neynarClient';
import { ContractService } from '../services/contractService';

const router = express.Router();
const neynarService = new NeynarService();
const contractService = new ContractService();

// Farcaster Frame endpoints
router.post('/frame', async (req, res) => {
  try {
    const { trustedData } = req.body;
    
    if (!trustedData) {
      return res.status(400).json({ error: 'Missing trusted data' });
    }

    // Extract user information from Farcaster frame
    const { messageBytes } = trustedData;
    const userFid = messageBytes?.fid;
    
    if (!userFid) {
      return res.status(400).json({ error: 'Invalid user FID' });
    }

    // Get user profile from Neynar
    const userProfile = await neynarService.getUserProfile(userFid);
    
    res.json({
      success: true,
      user: userProfile,
      message: 'Frame interaction successful'
    });
  } catch (error) {
    console.error('Frame error:', error);
    res.status(500).json({ error: 'Frame processing failed' });
  }
});

// Get trending Farcaster topics for prediction generation
router.get('/trending-topics', async (req, res) => {
  try {
    const topics = await neynarService.getTrendingTopics();
    res.json({
      success: true,
      topics,
      count: topics.length
    });
  } catch (error) {
    console.error('Error fetching trending topics:', error);
    res.status(500).json({ error: 'Failed to fetch trending topics' });
  }
});

// Get Farcaster posts by topic
router.get('/posts/:topic', async (req, res) => {
  try {
    const { topic } = req.params;
    const { limit = 20 } = req.query;
    
    const posts = await neynarService.getPostsByTopic(topic, Number(limit));
    res.json({
      success: true,
      posts,
      topic,
      count: posts.length
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// Farcaster webhook for real-time updates
router.post('/webhook', async (req, res) => {
  try {
    const { type, data } = req.body;
    
    switch (type) {
      case 'cast.created':
        // New cast created - could trigger prediction generation
        console.log('New cast:', data);
        break;
      case 'reaction.added':
        // Reaction added - could affect prediction outcomes
        console.log('New reaction:', data);
        break;
      case 'follow.added':
        // New follower - could create user-specific predictions
        console.log('New follower:', data);
        break;
      default:
        console.log('Unknown webhook type:', type);
    }
    
    res.json({ success: true, message: 'Webhook processed' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Get user's Farcaster activity
router.get('/user/:fid/activity', async (req, res) => {
  try {
    const { fid } = req.params;
    const { limit = 20 } = req.query;
    
    const posts = await neynarService.getUserPosts(Number(fid), Number(limit));
    const profile = await neynarService.getUserProfile(Number(fid));
    
    res.json({
      success: true,
      user: profile,
      posts,
      count: posts.length
    });
  } catch (error) {
    console.error('Error fetching user activity:', error);
    res.status(500).json({ error: 'Failed to fetch user activity' });
  }
});

// Search Farcaster users
router.get('/search/users', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ error: 'Search query required' });
    }
    
    const users = await neynarService.searchUsers(q);
    res.json({
      success: true,
      users,
      query: q,
      count: users.length
    });
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

export default router;
