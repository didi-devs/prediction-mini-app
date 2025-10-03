import React from "react";

const HeaderBar: React.FC = () => {
  return (
    <header className="bg-black border-b border-gray-800">
      <div className="flex justify-between items-center px-4 py-3">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🍃</span>
          <span className="text-xl font-bold">Whispers</span>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Connect Wallet
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderBar;
