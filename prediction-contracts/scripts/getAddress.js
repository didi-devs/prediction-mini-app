const { ethers } = require("ethers");

async function main() {
  // Your private key from .env
  const privateKey = "0x3cb3976acfce1dc869fb73fdab780dfb38ba42583ce90b3c537ec089ffa2a938";
  
  // Create wallet from private key
  const wallet = new ethers.Wallet(privateKey);
  
  console.log("🔑 Your Wallet Information:");
  console.log("📝 Address:", wallet.address);
  console.log("🔐 Private Key:", privateKey);
  console.log("");
  console.log("🚰 Use this address to get testnet ETH from:");
  console.log("   https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet");
  console.log("   or");
  console.log("   https://faucets.chain.link/base-sepolia");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
