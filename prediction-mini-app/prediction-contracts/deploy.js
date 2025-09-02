const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("🚀 Starting PredictionMarket deployment...");

  // Resolve RPC provider (v5)
  const rpcUrl = process.env.BASE_SEPOLIA_RPC_URL || "https://rpc.ankr.com/base_sepolia";
  const provider = new ethers.providers.JsonRpcProvider(rpcUrl);

  // Get the deployer account (robust to missing signers)
  let deployer;
  try {
    const signers = await ethers.getSigners();
    if (signers && signers.length > 0) {
      deployer = signers[0].connect(provider);
    }
  } catch (_) {}

  if (!deployer) {
    const privateKey = process.env.PRIVATE_KEY;
    if (!privateKey || privateKey.length < 64) {
      throw new Error("No signer available. Set PRIVATE_KEY in .env or pass it as an environment variable.");
    }
    deployer = new ethers.Wallet(privateKey, provider);
  }

  console.log("📝 Deploying contracts with account:", deployer.address);
  const balance = await provider.getBalance(deployer.address);
  console.log("💰 Account balance:", balance.toString());

  // Deploy PredictionMarket contract
  console.log("\n📦 Deploying PredictionMarket contract...");
  const PredictionMarket = await ethers.getContractFactory("PredictionMarket", deployer);
  const predictionMarket = await PredictionMarket.deploy();
  await predictionMarket.deployed();

  console.log("✅ PredictionMarket deployed to:", predictionMarket.address);

  // Verify deployment
  console.log("\n🔍 Verifying deployment...");
  const owner = await predictionMarket.owner();
  console.log("👑 Contract owner:", owner);
  console.log("🔐 Owner matches deployer:", owner === deployer.address);

  // Get initial contract stats
  const stats = await predictionMarket.getContractStats();
  console.log("\n📊 Initial contract stats:");
  console.log("   Total predictions:", stats.totalPredictions.toString());
  console.log("   Total builder fees:", ethers.utils.formatEther(stats.totalBuilderFeesAccumulated), "ETH");
  console.log("   Total volume:", ethers.utils.formatEther(stats.totalVolumeProcessed), "ETH");

  // Get contract constants
  console.log("\n⚙️ Contract constants:");
  console.log("   Minimum bet:", ethers.utils.formatEther(await predictionMarket.MINIMUM_BET()), "ETH");
  console.log("   Maximum bet:", ethers.utils.formatEther(await predictionMarket.MAXIMUM_BET()), "ETH");
  console.log("   Flat fee:", ethers.utils.formatEther(await predictionMarket.FLAT_FEE()), "ETH");
  console.log("   Builder fee %:", (await predictionMarket.BUILDER_FEE_PERCENT()).toString(), "%");

  console.log("\n🎉 Deployment completed successfully!");
  console.log("📋 Contract address:", predictionMarket.address);
  console.log("🌐 Network:", (await provider.getNetwork()).name || "baseSepolia");

  // Save deployment info
  const deploymentInfo = {
    network: "baseSepolia",
    contractAddress: predictionMarket.address,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    blockNumber: await provider.getBlockNumber(),
  };

  require("fs").writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\n💾 Deployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
