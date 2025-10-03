// COMMENTED OUT - VotingAmountModal component not currently used

// Export empty object to make this a module
export {};
/*
import React, { useState } from 'react';
import './VotingAmountModal.css';

interface VotingAmountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVote: (amount: string) => void;
}

const VotingAmountModal: React.FC<VotingAmountModalProps> = ({
  isOpen,
  onClose,
  onVote
}) => {
  const [amount, setAmount] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    onVote(amount);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Vote Amount</h2>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
        <div className="modal-buttons">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit}>Vote</button>
        </div>
      </div>
    </div>
  );
};

export default VotingAmountModal;
*/
