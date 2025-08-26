import React, { useState, useEffect } from 'react';
import { useMiniKit, useAddFrame, useOpenUrl, useClose, useViewProfile, useNotification } from '@coinbase/onchainkit/minikit';
import { usePredictionMarket, Prediction } from './hooks/usePredictionMarket';
import { WalletConnect } from './components/WalletConnect';
import { AIEventGenerator } from './components/AIEventGenerator';
import { AutomationControlPanel } from './components/AutomationControlPanel';
import { formatEther } from 'viem';
import './App.css';

function App() {
  const [activeFilter, setActiveFilter] = useState('ending-soon');
  const [betAmount, setBetAmount] = useState('0.001');
  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
  const [showAutomationPanel, setShowAutomationPanel] = useState(false);
  const [showAIGenerator, setShowAIGenerator] = useState(false);

  // Smart contract integration
  const {
    predictions,
    loading,
    error,
    placeBet,
    getUserStake,
    claimWinnings,
    isConnected,
    address,
  } = usePredictionMarket();

  // MiniKit hooks
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const close = useClose();
  const viewProfile = useViewProfile();
  const sendNotification = useNotification();

  // Initialize frame when ready
  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleVote = async (prediction: Prediction, vote: 'yes' | 'no') => {
    if (!isConnected) {
      alert('Please connect your wallet first!');
      return;
    }

    try {
      await placeBet(prediction.id, vote === 'yes', betAmount);
      alert(`Successfully placed ${vote.toUpperCase()} bet on "${prediction.title}"`);
    } catch (err) {
      console.error('Error placing bet:', err);
      alert('Failed to place bet. Please try again.');
    }
  };

  const handleClaimWinnings = async (prediction: Prediction) => {
    if (!isConnected) {
      alert('Please connect your wallet first!');
      return;
    }

    try {
      await claimWinnings(prediction.id);
      alert('Successfully claimed winnings!');
    } catch (err) {
      console.error('Error claiming winnings:', err);
      alert('Failed to claim winnings. Please try again.');
    }
  };

  const handleAddFrame = async () => {
    const result = await addFrame();
    if (result) {
      console.log('Frame added:', result.url, result.token);
    }
  };

  const handleViewProfile = () => {
    viewProfile();
  };

  const handleSendNotification = async () => {
    try {
      await sendNotification({
        title: 'New Prediction Available! 🎯',
        body: 'Check out the latest prediction market!'
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  };

  const formatEtherAmount = (amount: string) => {
    return parseFloat(amount).toFixed(4);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  return (
    <div className="app-container">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-bar-left">
          <span>01:58</span>
        </div>
        <div className="status-bar-right">
          <span>📶</span>
          <span>LTE</span>
          <span>🔋 10</span>
        </div>
      </div>

      {/* Header with MiniKit controls and wallet connection */}
      <header>
        <div className="logo">
          <span className="logo-icon">🍃</span>
          <span className="logo-text">Whispers</span>
        </div>
        <div className="header-controls">
          <WalletConnect />
          <div className="header-icons">
            <span className="header-icon">🔔</span>
            <span className="header-icon">⬜</span>
            <button
              type="button"
              className="header-icon"
              onClick={handleAddFrame}
            >
              SAVE
            </button>
            <button
              type="button"
              className="header-icon"
              onClick={close}
            >
              CLOSE
            </button>
            <button
              type="button"
              className="header-icon"
              onClick={handleViewProfile}
            >
              PROFILE
            </button>
            {context?.client.added && (
              <button
                type="button"
                className="header-icon"
                onClick={handleSendNotification}
              >
                NOTIFY
              </button>
            )}
            {/* Admin Controls */}
            <button
              type="button"
              className="header-icon admin-btn"
              onClick={() => setShowAIGenerator(!showAIGenerator)}
            >
              🤖 AI
            </button>
            <button
              type="button"
              className="header-icon admin-btn"
              onClick={() => setShowAutomationPanel(!showAutomationPanel)}
            >
              ⚙️ AUTO
            </button>
          </div>
        </div>
      </header>

      {/* Main Banner */}
      <div className="banner">
        <div className="banner-content">
          <div className="banner-text">
            <h1 className="banner-title">Predict the Future<br />of on-chain & win<br />rewards</h1>
            <p className="banner-subtitle">Join thousands of users making predictions on blockchain events</p>
            <button className="start-predicting-btn">Start predicting</button>
          </div>
          <div className="banner-graphic">
            <div className="crystal-ball"></div>
            <div className="coin-stack">
              <div className="coin">$</div>
              <div className="coin">$</div>
              <div className="coin">$</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bet Amount Input */}
      {isConnected && (
        <div className="bet-amount-section">
          <label htmlFor="betAmount">Bet Amount (ETH):</label>
          <input
            id="betAmount"
            type="number"
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
            min="0.001"
            max="10"
            step="0.001"
            className="bet-amount-input"
          />
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="error-message">
          Error: {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-message">
          Loading predictions...
        </div>
      )}

      {/* Trending Predictions Section */}
      <div className="trending-section">
        <div className="trending-header">
          <h2 className="trending-title">Live Predictions</h2>
          <div className="trending-filters">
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

        <div className="prediction-cards">
          {predictions.length > 0 ? (
            predictions.map((prediction) => (
              <div key={prediction.id} className="prediction-card">
                <div className="prediction-question">
                  <div className="prediction-icon">Ξ</div>
                  <span className="prediction-text">{prediction.title}</span>
                </div>
                
                <div className="prediction-details">
                  <div className="pool-info">
                    <span>Total Pool: {formatEtherAmount(prediction.totalPool)} ETH</span>
                    <span>Yes: {formatEtherAmount(prediction.yesStake)} ETH</span>
                    <span>No: {formatEtherAmount(prediction.noStake)} ETH</span>
                  </div>
                  <div className="deadline-info">
                    <span>Deadline: {formatDate(prediction.deadline)}</span>
                    <span>Status: {prediction.resolved ? 'Resolved' : 'Active'}</span>
                  </div>
                </div>
                
                {!prediction.resolved && isConnected && (
                  <div className="voting-buttons">
                    <button 
                      className="vote-btn yes-btn"
                      onClick={() => handleVote(prediction, 'yes')}
                      disabled={loading}
                    >
                      <span className="vote-icon">▲</span>
                      Yes
                    </button>
                    <button 
                      className="vote-btn no-btn"
                      onClick={() => handleVote(prediction, 'no')}
                      disabled={loading}
                    >
                      <span className="vote-icon">▼</span>
                      No
                    </button>
                  </div>
                )}
                
                {prediction.resolved && isConnected && (
                  <div className="claim-section">
                    <button 
                      className="claim-btn"
                      onClick={() => handleClaimWinnings(prediction)}
                      disabled={loading}
                    >
                      Claim Winnings
                    </button>
                  </div>
                )}
                
                <div className="card-footer">
                  <div className="vote-count">
                    <div className="vote-count-icon"></div>
                    <span>{prediction.resolved ? 'Resolved' : 'Active'}</span>
                  </div>
                  <div className="card-actions">
                    <span className="action-icon">📤</span>
                    <span className="action-icon">🔗</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-predictions">
              <p>No predictions available yet. Connect your wallet and create some predictions!</p>
            </div>
          )}
        </div>
      </div>

      {/* Admin Panels */}
      {showAIGenerator && (
        <div className="admin-panel-overlay">
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h3>🤖 AI Question Generator</h3>
              <button 
                className="close-btn"
                onClick={() => setShowAIGenerator(false)}
              >
                ✕
              </button>
            </div>
            <AIEventGenerator />
          </div>
        </div>
      )}

      {showAutomationPanel && (
        <div className="admin-panel-overlay">
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h3>⚙️ Automation Control Panel</h3>
              <button 
                className="close-btn"
                onClick={() => setShowAutomationPanel(false)}
              >
                ✕
              </button>
            </div>
            <AutomationControlPanel />
          </div>
        </div>
      )}

      {/* Footer with MiniKit branding */}
      <footer className="absolute bottom-4 flex items-center w-screen max-w-[520px] justify-center">
        <button
          type="button"
          className="mt-4 px-2 py-1 flex justify-start rounded-2xl font-semibold opacity-40 border border-black text-xs"
          onClick={() => openUrl('https://base.org/builders/minikit')}
        >
          BUILT ON BASE WITH MINIKIT
        </button>
      </footer>
    </div>
  );
}

export default App;
