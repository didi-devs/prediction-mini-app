const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting PredictionMarket deployment...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy PredictionMarket contract
  console.log("\n📦 Deploying PredictionMarket contract...");
  const PredictionMarket = await ethers.getContractFactory("PredictionMarket");
  const predictionMarket = await PredictionMarket.deploy();
  await predictionMarket.waitForDeployment();

  const contractAddress = await predictionMarket.getAddress();
  console.log("✅ PredictionMarket deployed to:", contractAddress);

  // Verify deployment
  console.log("\n🔍 Verifying deployment...");
  const owner = await predictionMarket.owner();
  console.log("👑 Contract owner:", owner);
  console.log("🔐 Owner matches deployer:", owner === deployer.address);

  // Get initial contract stats
  const stats = await predictionMarket.getContractStats();
  console.log("\n📊 Initial contract stats:");
  console.log("   Total predictions:", stats.totalPredictions.toString());
  console.log("   Total builder fees:", ethers.formatEther(stats.totalBuilderFeesAccumulated), "ETH");
  console.log("   Total volume:", ethers.formatEther(stats.totalVolumeProcessed), "ETH");

  // Get contract constants
  console.log("\n⚙️ Contract constants:");
  console.log("   Minimum bet:", ethers.formatEther(await predictionMarket.MINIMUM_BET()), "ETH");
  console.log("   Maximum bet:", ethers.formatEther(await predictionMarket.MAXIMUM_BET()), "ETH");
  console.log("   Flat fee:", ethers.formatEther(await predictionMarket.FLAT_FEE()), "ETH");
  console.log("   Builder fee %:", (await predictionMarket.BUILDER_FEE_PERCENT()).toString(), "%");

  console.log("\n🎉 Deployment completed successfully!");
  console.log("📋 Contract address:", contractAddress);
  console.log("🌐 Network:", network.name);
  console.log("🔗 Block explorer:", getBlockExplorerUrl(network.name));

  // Save deployment info
  const deploymentInfo = {
    network: network.name,
    contractAddress: contractAddress,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    blockNumber: await ethers.provider.getBlockNumber(),
  };

  console.log("\n💾 Deployment info saved to deployment-info.json");
  require("fs").writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
}

function getBlockExplorerUrl(networkName) {
  switch (networkName) {
    case "base":
      return "https://basescan.org";
    case "baseSepolia":
      return "https://sepolia.basescan.org";
    default:
      return "Local network";
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
