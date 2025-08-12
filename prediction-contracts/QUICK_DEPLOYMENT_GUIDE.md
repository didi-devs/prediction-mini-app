# 🚀 Quick Deployment Guide

## Step 1: Get Your Private Key
1. Open MetaMask
2. Go to Account Details → Export Private Key
3. Enter your password
4. Copy the private key (64 characters, no 0x prefix)

## Step 2: Get Test ETH
1. Visit: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet
2. Connect your wallet
3. Request test ETH (you need ~0.01 ETH)

## Step 3: Update Environment
Edit the `.env` file in this directory:

```env
# Replace this line with your actual private key (no 0x prefix)
PRIVATE_KEY=your_64_character_private_key_here

# Optional: Add BaseScan API key for contract verification
BASESCAN_API_KEY=your_basescan_api_key_here
```

## Step 4: Deploy Contract
```bash
npm run deploy:sepolia
```

## Step 5: Save Contract Address
After deployment, save the contract address for frontend integration.

---

## 🔧 What You Need Right Now:

1. **Private Key**: 64-character hex string from MetaMask
2. **Test ETH**: At least 0.01 ETH on Base Sepolia
3. **BaseScan API Key**: Optional, for contract verification

## ⚠️ Security Notes:
- Never share your private key
- Never commit .env file to git
- Test on Sepolia before mainnet

Ready to proceed? Just update the .env file with your private key and test ETH!
