import React from 'react';

const AutomationControlPanel: React.FC = () => {
  return (
    <div className="automation-panel">
      <h4>Automation Control Panel</h4>
      <p>Control automated prediction resolution</p>
      <div className="automation-controls">
        <button className="control-btn">Start Automation</button>
        <button className="control-btn">Stop Automation</button>
      </div>
    </div>
  );
};

export default AutomationControlPanel;
