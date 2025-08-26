# 🚀 Deployment Steps for Base Sepolia

## Step 1: Set up Environment Variables

### For Smart Contracts:
1. Copy `env-contracts.txt` to `.env` in the `prediction-mini-app` directory
2. Fill in your private key (64 characters, no 0x prefix)
3. Optional: Add BaseScan API key for verification

### For Frontend:
1. Copy `env-frontend.txt` to `.env` in the `prediction-react-app` directory
2. Fill in your OnchainKit API key
3. Optional: Add WalletConnect project ID

### For Backend:
1. Copy `env-backend.txt` to `.env` in the `prediction-mini-app` directory
2. Fill in your private key for admin functions

## Step 2: Deploy Smart Contract

From the `prediction-mini-app` directory:
```bash
npm run deploy:sepolia
```

This will:
- Deploy the PredictionMarket contract to Base Sepolia
- Show the contract address
- Save deployment info to `deployment-info.json`

## Step 3: Update Environment Files

After deployment, update these files with the contract address:
- `prediction-react-app/.env`: `REACT_APP_CONTRACT_ADDRESS`
- `prediction-mini-app/.env`: `CONTRACT_ADDRESS`

## Step 4: Verify Contract (Optional)

```bash
npm run verify:sepolia <CONTRACT_ADDRESS>
```

## Step 5: Test Integration

1. Start the backend: `cd prediction-mini-app && npm start`
2. Start the frontend: `cd prediction-react-app && npm start`
3. Connect wallet and test betting flow

## What You Need Right Now:

1. **Private Key**: 64-character hex string from MetaMask
2. **Base Sepolia Test ETH**: At least 0.01 ETH for deployment
3. **OnchainKit API Key**: For the frontend MiniKit integration

## Getting Test ETH:

Visit: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet
Or: https://bridge.base.org/deposit

## Next Steps After Deployment:

- Phase 3 automation will be enabled automatically
- Backend will handle event generation and resolution
- Frontend will connect to the deployed contract
- You can create predictions, place bets, and test the full flow
