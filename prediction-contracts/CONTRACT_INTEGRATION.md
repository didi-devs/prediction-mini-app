# 🔗 Contract Integration Guide

## 📋 After Deployment

Once you deploy the contract, you'll get a contract address. Use this guide to integrate it with your frontend and backend.

## 🎯 Frontend Integration (React App)

### 1. Update Environment Variables
Add to `prediction-react-app/.env`:
```env
REACT_APP_CONTRACT_ADDRESS=your_deployed_contract_address_here
REACT_APP_NETWORK_ID=84532
REACT_APP_RPC_URL=https://sepolia.base.org
```

### 2. Add Web3 Dependencies
In `prediction-react-app/`:
```bash
npm install wagmi viem @wagmi/core
```

### 3. Update App.tsx
Replace the static voting with real contract calls:
```typescript
// Add Web3 hooks for contract interaction
const { data: contract } = useContract({
  address: process.env.REACT_APP_CONTRACT_ADDRESS,
  abi: PredictionMarketABI
});

// Replace handleVote function
const handleVote = async (marketId: string, vote: 'yes' | 'no') => {
  if (contract) {
    await contract.placeBet(marketId, vote === 'yes');
  }
};
```

## 🔧 Backend Integration (Express API)

### 1. Add Web3 Dependencies
In `prediction-mini-app/`:
```bash
npm install ethers web3
```

### 2. Update Market Controller
Replace in-memory storage with contract calls:
```typescript
import { ethers } from 'ethers';
import PredictionMarketABI from './PredictionMarketABI.json';

export class MarketController {
  private provider: ethers.providers.JsonRpcProvider;
  private contract: ethers.Contract;

  constructor() {
    this.provider = new ethers.providers.JsonRpcProvider(
      process.env.BASE_SEPOLIA_RPC_URL
    );
    this.contract = new ethers.Contract(
      process.env.CONTRACT_ADDRESS,
      PredictionMarketABI,
      this.provider
    );
  }

  async createMarket(title: string, description: string, category: string) {
    // Call contract createPrediction function
    const tx = await this.contract.createPrediction(
      title, description, category, deadline, oracleCategory
    );
    return tx;
  }
}
```

## 📊 Contract ABI

The contract ABI will be generated after compilation in:
```
prediction-contracts/artifacts/contracts/PredictionMarket.sol/PredictionMarket.json
```

## 🔗 Key Functions to Integrate

### Frontend Functions:
- `placeBet(predictionId, outcome)` - Place YES/NO bets
- `getPrediction(predictionId)` - Get prediction details
- `getUserStake(predictionId, user)` - Get user's stake

### Backend Functions:
- `createPrediction(title, description, category, deadline, oracleCategory)` - Create new predictions
- `resolvePrediction(predictionId, outcome)` - Resolve predictions
- `getContractStats()` - Get overall statistics

## 🚀 Next Steps

1. **Deploy contract** (get address)
2. **Update environment variables** with contract address
3. **Add Web3 dependencies** to frontend/backend
4. **Replace static data** with contract calls
5. **Test integration** on Base Sepolia

## 📝 Environment Variables Needed

### Frontend (.env):
```env
REACT_APP_CONTRACT_ADDRESS=your_contract_address
REACT_APP_NETWORK_ID=84532
REACT_APP_RPC_URL=https://sepolia.base.org
```

### Backend (.env):
```env
CONTRACT_ADDRESS=your_contract_address
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
PRIVATE_KEY=your_private_key_for_admin_functions
```

Ready to integrate once you have the contract address! 🎯
