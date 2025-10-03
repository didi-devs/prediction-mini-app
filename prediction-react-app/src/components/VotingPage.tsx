import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../App";
import WalletConnectModal from "./WalletConnectModal";
import { ChevronDown } from "lucide-react";

const VotingPage: React.FC = () => {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showWalletDropdown, setShowWalletDropdown] = useState(false);
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [voteCounts, setVoteCounts] = useState({ yes: 56, no: 44, participants: 39 });
  const { isWalletConnected, setWalletConnected } = useContext(AppContext);
  const navigate = useNavigate();
  
  // Mock wallet address
  const walletAddress = "0x1234...5678";

  const handleVote = (vote: "yes" | "no") => {
    if (!isWalletConnected) {
      setShowWalletModal(true);
      return;
    }

    // Update vote counts
    setVoteCounts(prev => {
      const newCounts = { ...prev };
      if (vote === "yes") {
        newCounts.yes += 1;
        newCounts.no = Math.max(0, newCounts.no - 1);
      } else {
        newCounts.no += 1;
        newCounts.yes = Math.max(0, newCounts.yes - 1);
      }
      newCounts.participants += 1;
      return newCounts;
    });

    // Show success message
    alert(`Successfully voted ${vote.toUpperCase()}!`);
  };

  const handleWalletConnect = (walletType: string) => {
    // Mock wallet connection
    setWalletConnected(true);
    setShowWalletModal(false);
    alert(`Successfully connected ${walletType} wallet!`);
  };

  const toggleWalletDropdown = () => {
    setShowWalletDropdown(!showWalletDropdown);
  };

  const showBalance = () => {
    setShowBalanceModal(true);
    setShowWalletDropdown(false);
  };

  const disconnectWallet = () => {
    setWalletConnected(false);
    setShowWalletDropdown(false);
    alert("Wallet disconnected successfully!");
  };

  const handleQuestionClick = () => {
    navigate("/poll/1");
  };

  const totalVotes = voteCounts.yes + voteCounts.no;
  const yesPercent = totalVotes > 0 ? Math.round((voteCounts.yes / totalVotes) * 100) : 0;
  const noPercent = totalVotes > 0 ? Math.round((voteCounts.no / totalVotes) * 100) : 0;

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-black border-b border-gray-800">
        <div className="flex justify-between items-center px-4 py-3">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🍃</span>
            <span className="text-xl font-bold">Whispers</span>
          </div>
          <div className="flex items-center space-x-2">
            {isWalletConnected ? (
              <div className="relative">
                <button
                  onClick={toggleWalletDropdown}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm transition-colors"
                >
                  <span>{walletAddress}</span>
                  <ChevronDown size={16} className={`transition-transform ${showWalletDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {showWalletDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-600 z-10">
                    <button
                      onClick={showBalance}
                      className="w-full text-left px-4 py-3 text-white hover:bg-gray-700 rounded-t-lg transition-colors"
                    >
                      View Balance
                    </button>
                    <button
                      onClick={disconnectWallet}
                      className="w-full text-left px-4 py-3 text-white hover:bg-gray-700 rounded-b-lg transition-colors"
                    >
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                <span className="text-gray-400 text-sm">Not Connected</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4 text-white">Live Prediction</h2>
        
        {/* Prediction Card */}
        <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-md mb-4">
          <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
            <span className="flex items-center gap-1">
              <span>⏰</span>
              115d 17h
            </span>
            <span className="flex items-center gap-1">
              <span>👥</span>
              {voteCounts.participants} participants
            </span>
          </div>

          <h3 
            className="text-lg font-semibold mb-2 cursor-pointer hover:text-blue-400 transition-colors"
            onClick={handleQuestionClick}
          >
            AI Token market cap hits $500B by November 2025
          </h3>
          <p className="text-gray-400 text-sm mb-2">
            Will the combined market cap of all AI-related tokens reach $500B by Nov 30, 2025?
          </p>
          <p className="font-bold mb-2">Total Pool: $43.0K</p>

          <div className="flex justify-between text-sm mb-2">
            <span className="text-yellow-400">Yes {yesPercent}% <span className="text-gray-400">${(43 * yesPercent / 100).toFixed(1)}K</span></span>
            <span className="text-red-400">No {noPercent}% <span className="text-gray-400">${(43 * noPercent / 100).toFixed(1)}K</span></span>
          </div>

          <div className="w-full h-2 bg-gray-700 rounded-lg my-2">
            <div
              className="h-2 bg-yellow-500 rounded-lg transition-all duration-300"
              style={{ width: `${yesPercent}%` }}
            />
          </div>

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => handleVote("yes")}
              className="w-1/2 py-2 font-semibold text-white rounded-lg bg-green-500 hover:bg-green-600 transition-colors"
            >
              YES
            </button>
            <button
              onClick={() => handleVote("no")}
              className="w-1/2 py-2 font-semibold text-white rounded-lg bg-red-500 hover:bg-red-600 transition-colors"
            >
              NO
            </button>
          </div>
        </div>

      </div>

      {/* Wallet Connect Modal */}
      <WalletConnectModal
        isOpen={showWalletModal}
        onClose={() => setShowWalletModal(false)}
        onConnect={handleWalletConnect}
      />

      {/* Balance Modal */}
      {showBalanceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Wallet Balance</h3>
              <button
                onClick={() => setShowBalanceModal(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-1">ETH Balance</p>
                <p className="text-2xl font-bold">2.45 ETH</p>
                <p className="text-sm text-gray-400">≈ $4,900</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-1">USDC Balance</p>
                <p className="text-2xl font-bold">1,250 USDC</p>
                <p className="text-sm text-gray-400">≈ $1,250</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowBalanceModal(false)}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VotingPage;
