import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import marketRoutes from './routes/marketRoutes';
import farcasterRoutes from './routes/farcasterRoutes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', marketRoutes);
app.use('/api/farcaster', farcasterRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        service: 'Prediction Market API',
        version: '2.0.0',
        features: [
            'Smart Contract Integration',
            'AI Event Generation',
            'Automation Service',
            'Football API Integration',
            'Crypto Data Integration',
            'DeFi Protocol Integration',
            'Farcaster Integration',
            'Neynar API Integration'
        ]
    });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server only when run directly (not when imported by Vercel serverless)
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Prediction Market API running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`🎯 API endpoints: http://localhost:${PORT}/api`);
    console.log(`🤖 AI Generation: http://localhost:${PORT}/api/ai/generate`);
    console.log(`⚙️  Automation: http://localhost:${PORT}/api/automation/status`);
    console.log(`🟣 Farcaster: http://localhost:${PORT}/api/farcaster`);
  });
}

export default app;