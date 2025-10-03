// PredictionCard.tsx
import React from "react";
import { Users, Clock } from "lucide-react";

interface PredictionCardProps {
  timeLeft: string;
  title: string;
  description: string;
  totalPool: string;
  yesPercent: number;
  noPercent: number;
  yesAmount: string;
  noAmount: string;
}

const PredictionCard: React.FC<PredictionCardProps> = ({
  timeLeft,
  title,
  description,
  totalPool,
  yesPercent,
  noPercent,
  yesAmount,
  noAmount,
}) => {
  return (
    <div className="bg-[#121212] text-white rounded-2xl p-4 shadow-lg border border-gray-800 w-full max-w-md">
      {/* Header */}
      <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {timeLeft}
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          39
        </div>
      </div>

      {/* Title */}
      <h2 className="font-semibold text-lg mb-1">{title}</h2>
      <p className="text-gray-400 text-sm mb-3">{description}</p>

      {/* Pool */}
      <div className="text-gray-300 text-sm mb-3">Total Pool <span className="font-semibold text-white">{totalPool}</span></div>

      {/* Progress bars */}
      <div className="flex items-center justify-between text-sm font-semibold mb-1">
        <span className="text-yellow-400">Yes {yesPercent}% <span className="text-gray-400">{yesAmount}</span></span>
        <span className="text-red-400">No {noPercent}% <span className="text-gray-400">{noAmount}</span></span>
      </div>
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-yellow-400"
          style={{ width: `${yesPercent}%` }}
        />
      </div>

      {/* Vote buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-lg">
          Yes
        </button>
        <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg">
          No
        </button>
      </div>
    </div>
  );
};

export default PredictionCard;
