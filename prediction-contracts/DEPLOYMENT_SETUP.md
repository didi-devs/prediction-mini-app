# 🚀 Smart Contract Deployment Setup

## 📋 Prerequisites

### 1. **Get Test ETH for Base Sepolia**
- Visit: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet
- Or: https://bridge.base.org/deposit
- You need at least 0.01 ETH for deployment

### 2. **Get Your Private Key**
- Export your private key from MetaMask or your wallet
- **NEVER share this key!**

### 3. **Get BaseScan API Key (Optional)**
- Visit: https://basescan.org/apis
- Create account and get API key for contract verification

## 🔧 Environment Setup

Update your `.env` file with:

```env
# Your private key (without 0x prefix)
PRIVATE_KEY=your_actual_private_key_here

# BaseScan API key (optional)
BASESCAN_API_KEY=your_basescan_api_key_here

# Other settings are already configured
```

## 🎯 Deployment Commands

### Deploy to Base Sepolia Testnet:
```bash
npm run deploy:sepolia
```

### Verify Contract on BaseScan:
```bash
npm run verify:sepolia <CONTRACT_ADDRESS> 
```

## 📊 What You'll Get

After deployment, you'll have:
- ✅ **Contract Address**: Your deployed PredictionMarket contract
- ✅ **Owner**: Your wallet address with admin privileges
- ✅ **Network**: Base Sepolia testnet
- ✅ **Functions**: Create predictions, place bets, resolve outcomes

## 🔗 Next Steps

1. **Deploy the contract** (see commands above)
2. **Test the functions** using BaseScan or a dApp
3. **Integrate with frontend** using the contract address
4. **Deploy to mainnet** when ready

## ⚠️ Important Notes

- **Keep your private key secure**
- **Test thoroughly on Sepolia first**
- **Save the contract address** for frontend integration
- **Verify the contract** on BaseScan for transparency
