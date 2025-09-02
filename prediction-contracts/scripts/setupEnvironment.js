const fs = require('fs');
const path = require('path');

async function main() {
  console.log("🔧 Setting up environment for Base Sepolia...");
  
  const envPath = path.join(__dirname, '..', '.env');
  const envExamplePath = path.join(__dirname, '..', 'env.deployment');
  
  // Check if .env already exists
  if (fs.existsSync(envPath)) {
    console.log("✅ .env file already exists");
    
    // Read current .env content
    const envContent = fs.readFileSync(envPath, 'utf8');
    
    if (envContent.includes('your_private_key_here')) {
      console.log("⚠️  Private key not configured yet!");
      console.log("📝 Please edit the .env file and replace 'your_private_key_here' with your actual private key");
      console.log("🔑 Your private key should be 64 characters long (without 0x prefix)");
    } else {
      console.log("✅ Private key appears to be configured");
    }
  } else {
    // Copy from example
    if (fs.existsSync(envExamplePath)) {
      fs.copyFileSync(envExamplePath, envPath);
      console.log("✅ Created .env file from template");
      console.log("📝 Please edit the .env file and replace 'your_private_key_here' with your actual private key");
    } else {
      console.log("❌ Template file not found:", envExamplePath);
    }
  }
  
  console.log("\n📋 Next steps:");
  console.log("1. Edit prediction-contracts/.env file");
  console.log("2. Replace 'your_private_key_here' with your actual private key");
  console.log("3. Run: npx hardhat run scripts/checkBaseSepoliaBalance.js --network baseSepolia");
  console.log("\n🔒 Security reminder:");
  console.log("- Never share your private key");
  console.log("- Never commit .env files to git");
  console.log("- Use a test wallet for Base Sepolia");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
