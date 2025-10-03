// COMMENTED OUT - PredictionDetailModal component not currently used

// Export empty object to make this a module
export {};
/*
import React from 'react';
import './PredictionDetailModal.css';

interface PredictionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  prediction: any;
}

const PredictionDetailModal: React.FC<PredictionDetailModalProps> = ({
  isOpen,
  onClose,
  prediction
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{prediction?.title}</h2>
        <p>{prediction?.description}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default PredictionDetailModal;
*/
