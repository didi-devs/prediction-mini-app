import React, { useState, useEffect } from 'react';
import './VotingAmountModal.css';

interface VotingAmountModalProps {
  isOpen: boolean;
  onClose: () => void;
  voteType: 'yes' | 'no';
  predictionId: string;
  onVote: (amount: number, voteType: 'yes' | 'no') => void;
}

const VotingAmountModal: React.FC<VotingAmountModalProps> = ({
  isOpen,
  onClose,
  voteType,
  predictionId,
  onVote
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [amount, setAmount] = useState('0');

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setIsAnimating(true);
    } else {
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setAmount(value);
  };

  // Reset amount to 0 when modal opens
  useEffect(() => {
    if (isOpen) {
      setAmount('0');
    }
  }, [isOpen]);

  const handlePresetAmount = (presetAmount: string) => {
    if (presetAmount === 'max') {
      setAmount('1000'); // Set a reasonable max amount
    } else {
      setAmount(presetAmount);
    }
  };

  const handleVoteWithStaking = () => {
    const numAmount = parseFloat(amount);
    if (numAmount > 0) {
      onVote(numAmount, voteType);
      onClose();
    }
  };

  const handleVoteWithoutStaking = () => {
    onVote(0, voteType);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className={`voting-modal-overlay ${isAnimating ? 'animating' : ''}`}>
      <div className="voting-modal-backdrop" onClick={handleBackdropClick}></div>
      <div className="voting-modal-content">
        {/* Header */}
        <div className="voting-header">
          <button className="close-button" onClick={handleClose}>
            <span className="close-icon">×</span>
          </button>
          <h2 className="voting-title">Amount</h2>
        </div>

        {/* Amount Display */}
        <div className="amount-display">
          <div className="amount-input-container">
            <span className="dollar-sign">$</span>
            <input
              type="text"
              className="amount-input"
              value={amount}
              onChange={handleAmountChange}
              placeholder="0"
            />
          </div>
        </div>

        {/* Preset Amount Buttons */}
        <div className="preset-amounts">
          <button 
            className="preset-button"
            onClick={() => handlePresetAmount('10')}
          >
            $10
          </button>
          <button 
            className="preset-button"
            onClick={() => handlePresetAmount('50')}
          >
            $50
          </button>
          <button 
            className="preset-button"
            onClick={() => handlePresetAmount('100')}
          >
            $100
          </button>
          <button 
            className="preset-button"
            onClick={() => handlePresetAmount('max')}
          >
            max
          </button>
        </div>

        {/* Vote Button */}
        <button 
          className="vote-button"
          onClick={handleVoteWithStaking}
          disabled={!amount || parseFloat(amount) <= 0}
        >
          Vote {voteType} with ${amount}
        </button>

        {/* Vote Without Staking */}
        <button 
          className="vote-without-staking"
          onClick={handleVoteWithoutStaking}
        >
          Vote without staking
        </button>
      </div>
    </div>
  );
};

export default VotingAmountModal;
