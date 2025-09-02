import React, { useState } from 'react';
import './WhispersUI.css';
import PredictionDetailModal from './PredictionDetailModal';
import WalletConnectModal from './WalletConnectModal';
import VotingAmountModal from './VotingAmountModal';

interface Prediction {
  id: string;
  question: string;
  yesPercentage: number;
  noPercentage: number;
  participants: number;
  endingSoon: boolean;
  deadline?: number; // Unix timestamp for future integration
  totalPool?: string; // ETH amount for future integration
}

const WhispersUI: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'ending-soon' | 'recently-added'>('ending-soon');
  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isVotingModalOpen, setIsVotingModalOpen] = useState(false);
  const [currentVoteType, setCurrentVoteType] = useState<'yes' | 'no'>('yes');
  const [currentPredictionId, setCurrentPredictionId] = useState<string>('');

  // Mock data for predictions - will be replaced with real data later
  const predictions: Prediction[] = [
    {
      id: '1',
      question: 'Will Ethereum hit $4K in August?',
      yesPercentage: 68,
      noPercentage: 32,
      participants: 4271,
      endingSoon: true,
      deadline: 1735689600, // Example timestamp
      totalPool: '12.5'
    },
    {
      id: '2',
      question: 'Will Bitcoin reach $100K by end of year?',
      yesPercentage: 45,
      noPercentage: 55,
      participants: 3120,
      endingSoon: false,
      deadline: 1735689600,
      totalPool: '8.2'
    },
    {
      id: '3',
      question: 'Will Solana flip Ethereum in TVL?',
      yesPercentage: 23,
      noPercentage: 77,
      participants: 1890,
      endingSoon: true,
      deadline: 1735689600,
      totalPool: '5.7'
    }
  ];

  // Placeholder functions ready for future backend integration
  const handleVote = async (predictionId: string, vote: 'yes' | 'no') => {
    console.log(`Vote button clicked: ${vote} on prediction ${predictionId}`);
    setCurrentVoteType(vote);
    setCurrentPredictionId(predictionId);
    setIsVotingModalOpen(true);
  };

  const handleVoteWithAmount = async (amount: number, voteType: 'yes' | 'no') => {
    console.log(`Voting ${voteType} with $${amount} on prediction ${currentPredictionId}`);
    // TODO: Integrate with smart contract
    // await placeBet(currentPredictionId, voteType === 'yes', amount);
    // Close voting modal after voting
    setIsVotingModalOpen(false);
  };

  const handleShare = async (predictionId: string) => {
    console.log(`Sharing prediction ${predictionId}`);
    // TODO: Implement share functionality
    // await sharePrediction(predictionId);
  };

  const handleCopyLink = async (predictionId: string) => {
    console.log(`Copying link for prediction ${predictionId}`);
    // TODO: Implement copy link functionality
    // await copyToClipboard(`${window.location.origin}/prediction/${predictionId}`);
  };

  const handleStartPredicting = () => {
    console.log('Start predicting clicked');
    // TODO: Navigate to prediction creation or wallet connection
    // await connectWallet();
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
    // TODO: Show notifications panel
    // await showNotifications();
  };

  const handleWalletClick = () => {
    console.log('Wallet clicked');
    setIsWalletModalOpen(true);
  };

  const handlePredictionClick = (prediction: Prediction) => {
    setSelectedPrediction(prediction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPrediction(null);
  };

  const handleCloseWalletModal = () => {
    setIsWalletModalOpen(false);
  };

  const handleCloseVotingModal = () => {
    setIsVotingModalOpen(false);
  };

  return (
    <div className="whispers-app">
      {/* Header */}
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">🍃</div>
          <span className="logo-text">Whispers</span>
        </div>
        <div className="header-icons">
          <span 
            className="header-icon"
            onClick={handleNotificationClick}
          >
            🔔
          </span>
          <span 
            className="header-icon"
            onClick={handleWalletClick}
          >
            💳
          </span>
        </div>
      </header>

      {/* Promotional Banner */}
      <div className="promotional-banner">
        <div className="banner-content">
          <div className="banner-text">
            <h1 className="banner-title">Predict the Future of on-chain & win rewards</h1>
            <button 
              className="start-predicting-btn"
              onClick={handleStartPredicting}
            >
              Start predicting
            </button>
          </div>
          <div className="banner-graphic">
            <div className="crystal-ball">
              <span className="bitcoin-symbol">₿</span>
            </div>
            <div className="golden-coin">$</div>
            <div className="sparkles">
              <span className="sparkle">✨</span>
              <span className="sparkle">✨</span>
              <span className="sparkle">✨</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Predictions Section */}
      <div className="predictions-section">
        <div className="section-header">
          <h2 className="section-title">Trending Predictions</h2>
          <div className="filter-tabs">
            <span 
              className={`filter-tab ${activeFilter === 'ending-soon' ? 'active' : ''}`}
              onClick={() => setActiveFilter('ending-soon')}
            >
              Ending soon
            </span>
            <span 
              className={`filter-tab ${activeFilter === 'recently-added' ? 'active' : ''}`}
              onClick={() => setActiveFilter('recently-added')}
            >
              Recently added
            </span>
          </div>
        </div>

        {/* Prediction Cards */}
        <div className="prediction-cards">
          {predictions.map((prediction) => (
            <div 
              key={prediction.id} 
              className="prediction-card"
              onClick={() => handlePredictionClick(prediction)}
              style={{ cursor: 'pointer' }}
            >
              <div className="prediction-header">
                <span className="ethereum-icon">⟠</span>
                <span className="prediction-question">{prediction.question}</span>
              </div>
              
              <div className="voting-buttons">
                <button 
                  className="vote-btn yes-btn"
                  onClick={() => handleVote(prediction.id, 'yes')}
                >
                  <span className="vote-text">Yes</span>
                  <span className="vote-percentage">{prediction.yesPercentage}%</span>
                  <span className="vote-icon">▲</span>
                </button>
                <button 
                  className="vote-btn no-btn"
                  onClick={() => handleVote(prediction.id, 'no')}
                >
                  <span className="vote-text">No</span>
                  <span className="vote-percentage">{prediction.noPercentage}%</span>
                  <span className="vote-icon">▼</span>
                </button>
              </div>
              
              <div className="card-footer">
                <div className="participants">
                  <span className="participant-icon">👤</span>
                  <span className="participant-count">{prediction.participants.toLocaleString()}</span>
                </div>
                <div className="card-actions">
                  <span 
                    className="action-icon"
                    onClick={() => handleShare(prediction.id)}
                  >
                    📤
                  </span>
                  <span 
                    className="action-icon"
                    onClick={() => handleCopyLink(prediction.id)}
                  >
                    🔗
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prediction Detail Modal */}
      <PredictionDetailModal
        prediction={selectedPrediction}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Wallet Connect Modal */}
      <WalletConnectModal
        isOpen={isWalletModalOpen}
        onClose={handleCloseWalletModal}
      />

      {/* Voting Amount Modal */}
      <VotingAmountModal
        isOpen={isVotingModalOpen}
        onClose={handleCloseVotingModal}
        voteType={currentVoteType}
        predictionId={currentPredictionId}
        onVote={handleVoteWithAmount}
      />
    </div>
  );
};

export default WhispersUI;
