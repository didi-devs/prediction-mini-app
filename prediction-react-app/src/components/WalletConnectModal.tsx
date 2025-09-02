import React, { useState, useEffect } from 'react';
import './WalletConnectModal.css';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  isOpen,
  onClose
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [email, setEmail] = useState('');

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

  const handleEmailContinue = () => {
    console.log('Email continue clicked:', email);
    // TODO: Implement email authentication
  };

  const handleMetaMaskConnect = () => {
    console.log('MetaMask connect clicked');
    // TODO: Implement MetaMask connection
  };

  const handleCoinbaseConnect = () => {
    console.log('Coinbase Wallet connect clicked');
    // TODO: Implement Coinbase Wallet connection
  };

  const handleWalletConnect = () => {
    console.log('WalletConnect clicked');
    // TODO: Implement WalletConnect
  };

  const handleTermsClick = () => {
    console.log('Terms clicked');
    // TODO: Open terms page
  };

  const handlePolicyClick = () => {
    console.log('Policy clicked');
    // TODO: Open policy page
  };

  if (!isVisible) return null;

  return (
    <div className={`wallet-modal-overlay ${isAnimating ? 'animating' : ''}`}>
      <div className="wallet-modal-backdrop" onClick={handleBackdropClick}></div>
      <div className="wallet-modal-content">
        {/* Header */}
        <div className="wallet-header">
          <h1 className="welcome-text">Welcome to whispers</h1>
        </div>

        {/* Email Input Section */}
        <div className="email-section">
          <div className="email-input-container">
            <input
              type="email"
              className="email-input"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              className="continue-button"
              onClick={handleEmailContinue}
              disabled={!email.trim()}
            >
              continue
            </button>
          </div>
        </div>

        {/* Separator */}
        <div className="separator">
          <div className="separator-line"></div>
          <span className="separator-text">or</span>
          <div className="separator-line"></div>
        </div>

        {/* Wallet Connection Options */}
        <div className="wallet-options">
          <button 
            className="wallet-button metamask"
            onClick={handleMetaMaskConnect}
          >
            <div className="wallet-icon metamask-icon">
              <span className="fox-icon">🦊</span>
            </div>
          </button>
          
          <button 
            className="wallet-button coinbase"
            onClick={handleCoinbaseConnect}
          >
            <div className="wallet-icon coinbase-icon">
              <span className="coinbase-logo">C</span>
            </div>
          </button>
          
          <button 
            className="wallet-button walletconnect"
            onClick={handleWalletConnect}
          >
            <div className="wallet-icon walletconnect-icon">
              <span className="walletconnect-logo">W</span>
            </div>
          </button>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          <button className="footer-link" onClick={handleTermsClick}>
            Terms
          </button>
          <span className="footer-separator">•</span>
          <button className="footer-link" onClick={handlePolicyClick}>
            Policy
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletConnectModal;
