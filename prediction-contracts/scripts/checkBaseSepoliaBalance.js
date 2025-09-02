const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("🔍 Checking Base Sepolia wallet balance...");
  
  // Check if private key is configured
  if (!process.env.PRIVATE_KEY || process.env.PRIVATE_KEY === 'your_private_key_here') {
    console.log("❌ Error: Private key not configured!");
    console.log("📝 Please add your private key to the .env file:");
    console.log("   1. Copy prediction-contracts/env.deployment to prediction-contracts/.env");
    console.log("   2. Replace 'your_private_key_here' with your actual 64-character private key");
    console.log("   3. Make sure to remove the 0x prefix if present");
    process.exit(1);
  }

  try {
    // Create provider for Base Sepolia
    const provider = new ethers.JsonRpcProvider("https://base-sepolia.public.blastapi.io");
    
    // Create wallet from private key
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    
    console.log("📝 Wallet address:", wallet.address);
    console.log("🌐 Network: Base Sepolia (Chain ID: 84532)");
    
    // Get balance
    const balance = await provider.getBalance(wallet.address);
    const balanceInEth = ethers.formatEther(balance);
    
    console.log("💰 Balance:", balanceInEth, "ETH");
    console.log("💰 Balance (Wei):", balance.toString());
    
    // Check if balance is sufficient for transactions
    const minBalance = ethers.parseEther("0.001");
    if (balance < minBalance) {
      console.log("⚠️  Warning: Low balance! You need at least 0.001 ETH for transactions.");
      console.log("🚰 Get free testnet ETH from:");
      console.log("   - https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet");
      console.log("   - https://bridge.base.org/deposit");
    } else {
      console.log("✅ Sufficient balance for transactions!");
    }
    
    // Get network info
    const network = await provider.getNetwork();
    console.log("🔗 Connected to network:", network.name, "(Chain ID:", network.chainId, ")");
    
    // Get latest block
    const latestBlock = await provider.getBlockNumber();
    console.log("📦 Latest block number:", latestBlock);
    
  } catch (error) {
    console.error("❌ Error checking balance:", error.message);
    
    if (error.message.includes("invalid private key")) {
      console.log("💡 Make sure your private key is 64 characters long and doesn't include the 0x prefix");
    } else if (error.message.includes("network")) {
      console.log("💡 Check your internet connection and RPC URL");
    }
    
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Unexpected error:", error);
    process.exit(1);
  });
