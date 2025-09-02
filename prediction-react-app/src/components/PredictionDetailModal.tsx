import React, { useState, useEffect } from 'react';
import './PredictionDetailModal.css';
import VotingAmountModal from './VotingAmountModal';

interface Prediction {
  id: string;
  question: string;
  yesPercentage: number;
  noPercentage: number;
  participants: number;
  endingSoon: boolean;
  deadline?: number;
  totalPool?: string;
  createdDate?: string;
  category?: string;
  timeLeft?: string;
}

interface PredictionDetailModalProps {
  prediction: Prediction | null;
  isOpen: boolean;
  onClose: () => void;
}

const PredictionDetailModal: React.FC<PredictionDetailModalProps> = ({
  prediction,
  isOpen,
  onClose
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVotingModalOpen, setIsVotingModalOpen] = useState(false);
  const [currentVoteType, setCurrentVoteType] = useState<'yes' | 'no'>('yes');

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setIsAnimating(true);
    } else {
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300); // Match animation duration
    }
  }, [isOpen]);

  const handleBackClick = () => {
    onClose();
  };

  const handleVote = async (vote: 'yes' | 'no') => {
    console.log(`Vote button clicked: ${vote} on prediction ${prediction?.id}`);
    setCurrentVoteType(vote);
    setIsVotingModalOpen(true);
  };

  const handleVoteWithAmount = async (amount: number, voteType: 'yes' | 'no') => {
    console.log(`Voting ${voteType} with $${amount} on prediction ${prediction?.id}`);
    // TODO: Integrate with smart contract
    // Close both modals and return to homepage
    setIsVotingModalOpen(false);
    onClose();
  };

  const handleCloseVotingModal = () => {
    setIsVotingModalOpen(false);
    // Also close the prediction detail modal to return to homepage
    onClose();
  };

  const handleSetReminder = () => {
    console.log('Setting reminder for prediction result');
    // TODO: Implement reminder functionality
  };

  const handleViewComments = () => {
    console.log('Opening comments on Farcaster');
    // TODO: Open Farcaster comments
  };

  const handleShare = () => {
    console.log('Sharing prediction');
    // TODO: Implement share functionality
  };

  if (!isVisible || !prediction) return null;

  return (
    <div className={`prediction-modal-overlay ${isAnimating ? 'animating' : ''}`}>
      <div className="prediction-modal-backdrop" onClick={handleBackClick}></div>
      <div className="prediction-modal-content">
        {/* Header */}
        <header className="modal-header">
          <button className="back-button" onClick={handleBackClick}>
            <span className="back-arrow">←</span>
          </button>
          <div className="prediction-icon">
            <span className="ethereum-logo">⟠</span>
          </div>
          <div className="prediction-title">
            {prediction.question}
          </div>
          <button className="share-button" onClick={handleShare}>
            <span className="share-icon">🔗</span>
          </button>
        </header>

        {/* Poll Information Tags */}
        <div className="poll-info-tags">
          <span className="info-tag">Created: {prediction.createdDate || 'Aug 1st'}</span>
          <span className="info-tag">{prediction.category || 'Ethereum'}</span>
          <span className="info-tag">Ends in: {prediction.timeLeft || '6h 23m left'}</span>
          <span className="info-tag">Total Votes: {prediction.participants.toLocaleString()}</span>
        </div>

        {/* Set Reminder Button */}
        <button className="reminder-button" onClick={handleSetReminder}>
          Set Reminder for Result
        </button>

        {/* Live Poll Section */}
        <div className="live-poll-card">
          <div className="poll-header">
            <span className="poll-title">Live poll</span>
            <span className="live-indicator">📊</span>
          </div>

          {/* Poll Results */}
          <div className="poll-results">
            {/* Yes Option */}
            <div className="poll-option">
              <div className="option-label">Yes</div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar yes-progress"
                  style={{ width: `${prediction.yesPercentage}%` }}
                >
                  <span className="progress-text">{prediction.yesPercentage}%</span>
                </div>
                <div className="progress-bar-bg"></div>
              </div>
            </div>

            {/* No Option */}
            <div className="poll-option">
              <div className="option-label">No</div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar no-progress"
                  style={{ width: `${prediction.noPercentage}%` }}
                >
                  <span className="progress-text">{prediction.noPercentage}%</span>
                </div>
                <div className="progress-bar-bg"></div>
              </div>
            </div>
          </div>

          {/* Wallet Status */}
          <div className="wallet-status">
            <span className="wallet-icon">💳</span>
            <span className="wallet-text">wallet</span>
            <div className="status-line"></div>
            <span className="status-text">Connected</span>
          </div>
        </div>

        {/* Comments Section */}
        <div className="comments-section">
          <div className="comments-header">
            <span className="comments-icon">💬</span>
            <span className="comments-text">Want to share your take?</span>
          </div>
          <button className="comments-button" onClick={handleViewComments}>
            <span>View Comments on Farcaster</span>
            <span className="arrow-icon">→</span>
          </button>
        </div>

        {/* Voting Buttons */}
        <div className="voting-section">
          <button 
            className="vote-button yes-vote"
            onClick={() => handleVote('yes')}
          >
            <span className="vote-text">Yes {prediction.yesPercentage}%</span>
            <span className="vote-icon">▲</span>
          </button>
          <button 
            className="vote-button no-vote"
            onClick={() => handleVote('no')}
          >
            <span className="vote-text">No {prediction.noPercentage}%</span>
            <span className="vote-icon">▼</span>
          </button>
        </div>
      </div>

      {/* Voting Amount Modal */}
      <VotingAmountModal
        isOpen={isVotingModalOpen}
        onClose={handleCloseVotingModal}
        voteType={currentVoteType}
        predictionId={prediction?.id || ''}
        onVote={handleVoteWithAmount}
      />
    </div>
  );
};

export default PredictionDetailModal;
