import React, { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

interface FarcasterPost {
  id: string;
  author: string;
  content: string;
  timestamp: number;
  likes: number;
  recasts: number;
  replies: number;
}

interface TrendingTopic {
  name: string;
  mentions: number;
}

export const FarcasterMiniApp: React.FC = () => {
  const { address, isConnected } = useAccount();
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([]);
  const [recentPosts, setRecentPosts] = useState<FarcasterPost[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  // Fetch trending topics from Farcaster
  const fetchTrendingTopics = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/farcaster/trending-topics');
      const data = await response.json();
      
      if (data.success) {
        setTrendingTopics(data.topics.map((topic: string) => ({
          name: topic,
          mentions: Math.floor(Math.random() * 100) + 10 // Mock data for now
        })));
      }
    } catch (err) {
      setError('Failed to fetch trending topics');
      console.error('Error fetching topics:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch posts by topic
  const fetchPostsByTopic = async (topic: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/farcaster/posts/${encodeURIComponent(topic)}`);
      const data = await response.json();
      
      if (data.success) {
        setRecentPosts(data.posts);
        setSelectedTopic(topic);
      }
    } catch (err) {
      setError('Failed to fetch posts');
      console.error('Error fetching posts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Generate prediction from Farcaster topic
  const generatePrediction = async (topic: string) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          category: 'farcaster',
          topic: topic 
        })
      });
      
      const data = await response.json();
      if (data.success) {
        // Handle successful prediction generation
        console.log('Prediction generated:', data);
      }
    } catch (err) {
      setError('Failed to generate prediction');
      console.error('Error generating prediction:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTrendingTopics();
  }, []);

  return (
    <div className="farcaster-mini-app">
      <div className="header">
        <h1>🟣 Farcaster Prediction Market</h1>
        <p>Create predictions based on trending Farcaster topics</p>
        
        {!isConnected && (
          <div className="connect-prompt">
            <p>Connect your wallet to start creating predictions</p>
            <ConnectButton />
          </div>
        )}
      </div>

      {isConnected && (
        <>
          {/* Trending Topics Section */}
          <Card className="trending-topics">
            <h2>🔥 Trending Topics</h2>
            <div className="topics-grid">
              {trendingTopics.map((topic, index) => (
                <Badge
                  key={index}
                  variant={selectedTopic === topic.name ? 'primary' : 'secondary'}
                  onClick={() => fetchPostsByTopic(topic.name)}
                  className="topic-badge"
                >
                  {topic.name} ({topic.mentions})
                </Badge>
              ))}
            </div>
            <Button 
              onClick={fetchTrendingTopics}
              disabled={isLoading}
              className="refresh-btn"
            >
              {isLoading ? 'Refreshing...' : '🔄 Refresh Topics'}
            </Button>
          </Card>

          {/* Recent Posts Section */}
          {selectedTopic && (
            <Card className="recent-posts">
              <h2>📝 Recent Posts about #{selectedTopic}</h2>
              <div className="posts-list">
                {recentPosts.map((post) => (
                  <div key={post.id} className="post-item">
                    <div className="post-header">
                      <span className="author">@{post.author}</span>
                      <span className="timestamp">
                        {new Date(post.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="content">{post.content}</p>
                    <div className="post-stats">
                      <span>❤️ {post.likes}</span>
                      <span>🔄 {post.recasts}</span>
                      <span>💬 {post.replies}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => generatePrediction(selectedTopic)}
                disabled={isLoading}
                className="generate-btn"
              >
                🎯 Generate Prediction from #{selectedTopic}
              </Button>
            </Card>
          )}

          {/* Quick Actions */}
          <Card className="quick-actions">
            <h2>⚡ Quick Actions</h2>
            <div className="actions-grid">
              <Button 
                onClick={() => fetchTrendingTopics()}
                disabled={isLoading}
                variant="outline"
              >
                🔥 Get Trending Topics
              </Button>
              <Button 
                onClick={() => fetchPostsByTopic('ethereum')}
                disabled={isLoading}
                variant="outline"
              >
                📊 Ethereum Posts
              </Button>
              <Button 
                onClick={() => fetchPostsByTopic('base')}
                disabled={isLoading}
                variant="outline"
              >
                🏗️ Base Posts
              </Button>
            </div>
          </Card>
        </>
      )}

      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
          <Button onClick={() => setError('')} variant="outline">
            Dismiss
          </Button>
        </div>
      )}

      <style jsx>{`
        .farcaster-mini-app {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .header h1 {
          color: #8b5cf6;
          margin-bottom: 10px;
        }
        
        .connect-prompt {
          margin-top: 20px;
          padding: 20px;
          background: #f8fafc;
          border-radius: 8px;
        }
        
        .topics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 10px;
          margin: 20px 0;
        }
        
        .topic-badge {
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .topic-badge:hover {
          transform: translateY(-2px);
        }
        
        .posts-list {
          max-height: 400px;
          overflow-y: auto;
          margin: 20px 0;
        }
        
        .post-item {
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 15px;
          margin-bottom: 15px;
          background: #f8fafc;
        }
        
        .post-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 14px;
        }
        
        .author {
          font-weight: bold;
          color: #8b5cf6;
        }
        
        .timestamp {
          color: #64748b;
        }
        
        .content {
          margin-bottom: 10px;
          line-height: 1.5;
        }
        
        .post-stats {
          display: flex;
          gap: 15px;
          font-size: 14px;
          color: #64748b;
        }
        
        .actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }
        
        .error-message {
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 8px;
          padding: 15px;
          margin: 20px 0;
          text-align: center;
        }
        
        .refresh-btn, .generate-btn {
          margin-top: 15px;
          width: 100%;
        }
      `}</style>
    </div>
  );
};


