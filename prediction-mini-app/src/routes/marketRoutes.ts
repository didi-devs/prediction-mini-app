import express from 'express';
import { MarketController } from '../controllers/marketController';

const router = express.Router();
const marketController = new MarketController();

// Get all markets
router.get('/markets', async (req, res) => {
    try {
        const markets = await marketController.getAllMarkets();
            res.json(markets);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch markets' });
    }
});

// Get specific market
router.get('/market/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const market = await marketController.getMarket(id);
            if (market) {
                res.json(market);
            } else {
                res.status(404).json({ error: 'Market not found' });
            }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch market' });
    }
});

// Create new market (admin)
router.post('/market', async (req, res) => {
    try {
        const { title, description, category, deadline, oracleCategory } = req.body;
        
        if (!title || !description || !category || !deadline || !oracleCategory) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const result = await marketController.createMarket(title, description, category, deadline, oracleCategory);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create market' });
    }
});

// Generate AI events
router.post('/ai/generate', async (req, res) => {
    try {
        const { category } = req.body;
        const result = await marketController.generateAIEvents(category);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate AI events' });
    }
});

// Create AI-generated events on blockchain
router.post('/ai/create', async (req, res) => {
    try {
        const { category, maxEvents } = req.body;
        const result = await marketController.createAIEvents(category, maxEvents);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create AI events' });
    }
});

// Resolve prediction (admin)
router.post('/market/:id/resolve', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { outcome } = req.body;
        
        if (typeof outcome !== 'boolean') {
            return res.status(400).json({ error: 'Outcome must be a boolean' });
        }

        const result = await marketController.resolvePrediction(id, outcome);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to resolve prediction' });
    }
});

// Place bet (placeholder - should be done from frontend)
router.post('/market/:id/bet', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { amount } = req.body;
        
        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid bet amount' });
        }

        const result = await marketController.placeBet(id, amount);
            res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to place bet' });
        }
    });

    // Get contract statistics
router.get('/stats', async (req, res) => {
        try {
        const stats = await marketController.getContractStats();
            res.json(stats);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
});

// Get user stake
router.get('/market/:id/stake/:address', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const address = req.params.address;
        
        if (!address) {
            return res.status(400).json({ error: 'User address required' });
        }

        const stake = await marketController.getUserStake(id, address);
        res.json(stake);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user stake' });
    }
});

// Automation routes
router.post('/automation/start', async (req, res) => {
    try {
        const result = await marketController.startAutomation();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to start automation' });
    }
});

router.post('/automation/stop', async (req, res) => {
    try {
        const result = await marketController.stopAutomation();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to stop automation' });
    }
});

router.get('/automation/status', async (req, res) => {
    try {
        const result = await marketController.getAutomationStatus();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get automation status' });
    }
});

router.get('/automation/api-stats', async (req, res) => {
    try {
        const result = await marketController.getApiUsageStats();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get API usage stats' });
    }
});

router.put('/automation/config', async (req, res) => {
    try {
        const config = req.body;
        const result = await marketController.updateAutomationConfig(config);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update automation config' });
    }
});

router.post('/automation/generate-events', async (req, res) => {
    try {
        const result = await marketController.manualEventGeneration();
            res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate events manually' });
    }
});

router.post('/automation/check-resolutions', async (req, res) => {
    try {
        const result = await marketController.manualResolutionCheck();
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to check resolutions manually' });
    }
});

export default router;
