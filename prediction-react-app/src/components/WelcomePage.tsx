import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../App";

const WelcomePage: React.FC = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { setUserEmail, setWalletConnected } = useContext(AppContext);

  const handleEmailEnter = () => {
    if (email.trim()) {
      setUserEmail(email.trim());
      navigate("/voting");
    }
  };

  const handleWalletConnect = (walletType: string) => {
    // Mock wallet connection
    setWalletConnected(true);
    setUserEmail(null); // Clear email if wallet is used
    navigate("/voting");
  };

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center items-center px-6">
      {/* Logo */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🍃</div>
        <h1 className="text-4xl font-bold text-white mb-2">Whispers</h1>
        <p className="text-gray-400 text-lg">Predict the future, win rewards</p>
      </div>

      {/* Email Input Section */}
      <div className="w-full max-w-sm mb-8">
        <div className="mb-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            onKeyPress={(e) => e.key === "Enter" && handleEmailEnter()}
          />
        </div>
        <button
          onClick={handleEmailEnter}
          disabled={!email.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Login
        </button>
      </div>

      {/* Separator */}
      <div className="flex items-center w-full max-w-sm mb-8">
        <div className="flex-1 h-px bg-gray-600"></div>
        <span className="px-4 text-gray-400 text-sm">or</span>
        <div className="flex-1 h-px bg-gray-600"></div>
      </div>

      {/* Wallet Options (Icons Only) */}
      <div className="w-full max-w-sm">
        <p className="text-gray-400 text-sm text-center mb-4">Connect with wallet</p>
        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={() => handleWalletConnect("MetaMask")}
            className="flex flex-col items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
          >
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">🦊</div>
            <span className="text-xs text-gray-400">MetaMask</span>
          </button>
          
          <button
            onClick={() => handleWalletConnect("Coinbase")}
            className="flex flex-col items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
          >
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">C</div>
            <span className="text-xs text-gray-400">Coinbase</span>
          </button>
          
          <button
            onClick={() => handleWalletConnect("WalletConnect")}
            className="flex flex-col items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
          >
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">W</div>
            <span className="text-xs text-gray-400">WalletConnect</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center">
        <p className="text-gray-500 text-sm">
          By continuing, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};

export default WelcomePage;
