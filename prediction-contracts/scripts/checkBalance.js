const { ethers } = require("hardhat");

async function main() {
  console.log("🔍 Checking wallet balance...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Account address:", deployer.address);
  
  const balance = await deployer.getBalance();
  console.log("💰 Account balance:", ethers.utils.formatEther(balance), "ETH");
  
  if (balance.lt(ethers.utils.parseEther("0.01"))) {
    console.log("⚠️  Warning: Low balance! You need at least 0.01 ETH for deployment.");
    console.log("🚰 Get free testnet ETH from: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet");
  } else {
    console.log("✅ Sufficient balance for deployment!");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
