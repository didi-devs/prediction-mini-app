import React, { useState, useEffect } from 'react';
import './AutomationControlPanel.css';

interface AutomationConfig {
  eventGenerationInterval: string;
  resolutionCheckInterval: string;
  maxEventsPerGeneration: number;
  enableFootballEvents: boolean;
  enableCryptoEvents: boolean;
  enableDeFiEvents: boolean;
}

interface AutomationStatus {
  isRunning: boolean;
  config: AutomationConfig;
}

interface ApiUsageStats {
  currentUsage: { [key: string]: number };
  limits: { [key: string]: number };
  remaining: { [key: string]: number };
}

const AutomationControlPanel: React.FC = () => {
  const [status, setStatus] = useState<AutomationStatus | null>(null);
  const [apiStats, setApiStats] = useState<ApiUsageStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxEvents, setMaxEvents] = useState(3);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'farcaster', label: 'Farcaster' },
    { value: 'crypto', label: 'Crypto' },
    { value: 'defi', label: 'DeFi' },
    { value: 'football', label: 'Sports' }
  ];

  // Fetch automation status
  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/automation/status');
      const data = await response.json();
      if (data.success) {
        setStatus(data.status);
      }
    } catch (error) {
      console.error('Error fetching automation status:', error);
    }
  };

  // Fetch API usage statistics
  const fetchApiStats = async () => {
    try {
      const response = await fetch('/api/automation/api-stats');
      const data = await response.json();
      if (data.success) {
        setApiStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching API stats:', error);
    }
  };

  // Start automation
  const startAutomation = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/automation/start', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        setMessage('Automation started successfully');
        fetchStatus();
      } else {
        setMessage('Failed to start automation');
      }
    } catch (error) {
      setMessage('Error starting automation');
      console.error('Error starting automation:', error);
    }
    setLoading(false);
  };

  // Stop automation
  const stopAutomation = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/automation/stop', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        setMessage('Automation stopped successfully');
        fetchStatus();
      } else {
        setMessage('Failed to stop automation');
      }
    } catch (error) {
      setMessage('Error stopping automation');
      console.error('Error stopping automation:', error);
    }
    setLoading(false);
  };

  // Generate questions manually
  const generateQuestions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/automation/generate-events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory === 'all' ? undefined : selectedCategory,
          maxEvents
        })
      });
      const data = await response.json();
      if (data.success) {
        setMessage(`Generated ${data.count} questions successfully`);
      } else {
        setMessage('Failed to generate questions');
      }
    } catch (error) {
      setMessage('Error generating questions');
      console.error('Error generating questions:', error);
    }
    setLoading(false);
  };

  // Check resolutions manually
  const checkResolutions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/automation/check-resolutions', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        setMessage('Resolution check completed');
      } else {
        setMessage('Failed to check resolutions');
      }
    } catch (error) {
      setMessage('Error checking resolutions');
      console.error('Error checking resolutions:', error);
    }
    setLoading(false);
  };

  // Update automation configuration
  const updateConfig = async (newConfig: Partial<AutomationConfig>) => {
    setLoading(true);
    try {
      const response = await fetch('/api/automation/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig)
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Configuration updated successfully');
        fetchStatus();
      } else {
        setMessage('Failed to update configuration');
      }
    } catch (error) {
      setMessage('Error updating configuration');
      console.error('Error updating configuration:', error);
    }
    setLoading(false);
  };

  // Load data on component mount
  useEffect(() => {
    fetchStatus();
    fetchApiStats();
    
    // Refresh data every 30 seconds
    const interval = setInterval(() => {
      fetchStatus();
      fetchApiStats();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Clear message after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="automation-panel">
      <h2>🤖 AI Automation Control Panel</h2>
      
      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      {/* Status Section */}
      <div className="status-section">
        <h3>📊 System Status</h3>
        <div className="status-grid">
          <div className="status-item">
            <span className="label">Automation Status:</span>
            <span className={`value ${status?.isRunning ? 'running' : 'stopped'}`}>
              {status?.isRunning ? '🟢 Running' : '🔴 Stopped'}
            </span>
          </div>
          <div className="status-item">
            <span className="label">Question Generation:</span>
            <span className="value">{status?.config.eventGenerationInterval}</span>
          </div>
          <div className="status-item">
            <span className="label">Resolution Check:</span>
            <span className="value">{status?.config.resolutionCheckInterval}</span>
          </div>
          <div className="status-item">
            <span className="label">Max Questions:</span>
            <span className="value">{status?.config.maxEventsPerGeneration}</span>
          </div>
        </div>
      </div>

      {/* API Usage Section */}
      {apiStats && (
        <div className="api-section">
          <h3>📡 API Usage</h3>
          <div className="api-grid">
            {Object.entries(apiStats.remaining).map(([source, remaining]) => (
              <div key={source} className="api-item">
                <span className="api-name">{source}</span>
                <div className="api-usage">
                  <div className="usage-bar">
                    <div 
                      className="usage-fill" 
                      style={{ 
                        width: `${((apiStats.limits[source] - remaining) / apiStats.limits[source]) * 100}%` 
                      }}
                    />
                  </div>
                  <span className="usage-text">
                    {apiStats.currentUsage[source]}/{apiStats.limits[source]} calls
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Control Section */}
      <div className="control-section">
        <h3>🎮 Manual Controls</h3>
        
        <div className="control-grid">
          {/* Start/Stop Automation */}
          <div className="control-group">
            <h4>Automation Control</h4>
            <div className="button-group">
              <button 
                onClick={startAutomation} 
                disabled={loading || status?.isRunning}
                className="btn btn-success"
              >
                ▶️ Start Automation
              </button>
              <button 
                onClick={stopAutomation} 
                disabled={loading || !status?.isRunning}
                className="btn btn-danger"
              >
                ⏹️ Stop Automation
              </button>
            </div>
          </div>

          {/* Manual Question Generation */}
          <div className="control-group">
            <h4>Generate Questions</h4>
            <div className="form-group">
              <label>Category:</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="form-select"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Max Questions:</label>
              <input 
                type="number" 
                value={maxEvents} 
                onChange={(e) => setMaxEvents(parseInt(e.target.value))}
                min="1" 
                max="10"
                className="form-input"
              />
            </div>
            <button 
              onClick={generateQuestions} 
              disabled={loading}
              className="btn btn-primary"
            >
              🎲 Generate Questions
            </button>
          </div>

          {/* Manual Resolution Check */}
          <div className="control-group">
            <h4>Resolution Check</h4>
            <button 
              onClick={checkResolutions} 
              disabled={loading}
              className="btn btn-warning"
            >
              🔍 Check Resolutions
            </button>
          </div>
        </div>
      </div>

      {/* Configuration Section */}
      <div className="config-section">
        <h3>⚙️ Configuration</h3>
        <div className="config-grid">
          <div className="config-item">
            <label>
              <input 
                type="checkbox" 
                checked={status?.config.enableFootballEvents}
                onChange={(e) => updateConfig({ enableFootballEvents: e.target.checked })}
              />
              Enable Football Events
            </label>
          </div>
          <div className="config-item">
            <label>
              <input 
                type="checkbox" 
                checked={status?.config.enableCryptoEvents}
                onChange={(e) => updateConfig({ enableCryptoEvents: e.target.checked })}
              />
              Enable Crypto Events
            </label>
          </div>
          <div className="config-item">
            <label>
              <input 
                type="checkbox" 
                checked={status?.config.enableDeFiEvents}
                onChange={(e) => updateConfig({ enableDeFiEvents: e.target.checked })}
              />
              Enable DeFi Events
            </label>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="info-section">
        <h3>ℹ️ System Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <strong>Question Generation:</strong> Every 6 hours
          </div>
          <div className="info-item">
            <strong>Resolution Check:</strong> Every 15 minutes
          </div>
          <div className="info-item">
            <strong>Cost:</strong> $0/month (uses free API tiers)
          </div>
          <div className="info-item">
            <strong>Reliability:</strong> 99%+ uptime with fallbacks
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationControlPanel;
