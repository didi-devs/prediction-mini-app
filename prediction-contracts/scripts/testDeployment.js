const { ethers } = require("hardhat");

async function main() {
  console.log("🧪 Testing deployed contract...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Testing with account:", deployer.address);

  // Contract address from deployment
  const contractAddress = "0xCaA1357bEA096fe58E1Bf42B2B0336eCFc72AD5b";
  console.log("📋 Contract address:", contractAddress);

  // Get contract factory and attach to deployed contract
  const PredictionMarket = await ethers.getContractFactory("PredictionMarket");
  const contract = PredictionMarket.attach(contractAddress);

  try {
    // Test basic contract functions
    console.log("\n🔍 Testing contract functions...");
    
    // Get contract stats
    const stats = await contract.getContractStats();
    console.log("📊 Contract stats:");
    console.log("   Total predictions:", stats.totalPredictions.toString());
    console.log("   Total builder fees:", ethers.formatEther(stats.totalBuilderFeesAccumulated), "ETH");
    console.log("   Total volume:", ethers.formatEther(stats.totalVolumeProcessed), "ETH");

    // Get contract constants
    console.log("\n⚙️ Contract constants:");
    console.log("   Minimum bet:", ethers.formatEther(await contract.MINIMUM_BET()), "ETH");
    console.log("   Maximum bet:", ethers.formatEther(await contract.MAXIMUM_BET()), "ETH");
    console.log("   Flat fee:", ethers.formatEther(await contract.FLAT_FEE()), "ETH");
    console.log("   Builder fee %:", (await contract.BUILDER_FEE_PERCENT()).toString(), "%");

    // Check if contract is paused
    const isPaused = await contract.paused();
    console.log("   Contract paused:", isPaused);

    console.log("\n✅ Contract deployment test successful!");
    console.log("🎉 Your PredictionMarket contract is working correctly on Base Sepolia!");

  } catch (error) {
    console.error("❌ Contract test failed:", error.message);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Test failed:", error);
    process.exit(1);
  });

