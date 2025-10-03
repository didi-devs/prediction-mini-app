import React from "react";

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (walletType: string) => void;
}

const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  isOpen,
  onClose,
  onConnect,
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-sm">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Connect Wallet</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Wallet Options */}
        <div className="space-y-3">
          <button
            onClick={() => onConnect("MetaMask")}
            className="w-full flex items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <div className="text-2xl mr-4">🦊</div>
            <div className="text-left">
              <div className="text-white font-medium">MetaMask</div>
              <div className="text-gray-400 text-sm">Connect using MetaMask</div>
            </div>
          </button>

          <button
            onClick={() => onConnect("Coinbase")}
            className="w-full flex items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <div className="text-2xl mr-4">C</div>
            <div className="text-left">
              <div className="text-white font-medium">Coinbase Wallet</div>
              <div className="text-gray-400 text-sm">Connect using Coinbase</div>
            </div>
          </button>

          <button
            onClick={() => onConnect("WalletConnect")}
            className="w-full flex items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <div className="text-2xl mr-4">W</div>
            <div className="text-left">
              <div className="text-white font-medium">WalletConnect</div>
              <div className="text-gray-400 text-sm">Connect using WalletConnect</div>
            </div>
          </button>

          <button
            onClick={() => onConnect("Farcaster")}
            className="w-full flex items-center p-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 rounded-lg transition-colors"
          >
            <div className="text-2xl mr-4">📱</div>
            <div className="text-left">
              <div className="text-white font-medium">Farcaster Wallet</div>
              <div className="text-purple-200 text-sm">Connect using Farcaster</div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-xs">
            By connecting a wallet, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
};

export default WalletConnectModal;