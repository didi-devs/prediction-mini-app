import React from "react";
import HeaderBar from "./HeaderBar";
import PredictionCard from "./PredictionCard";

const HomePage: React.FC = () => {
  const samplePredictions = [
    {
      title: "AI Token market cap hits $500B by November 2025",
      description: "Will the combined market cap of all AI-related tokens reach $500B by Nov 30, 2025?",
      yesPercent: 56,
      noPercent: 44,
      totalPool: "$43.0K",
      daysLeft: "115d 17h",
      participants: 39,
    },
    {
      title: "Meta launches VR crypto wallet",
      description: "Will Meta announce an integrated cryptocurrency wallet for their VR platform by Sep 2025?",
      yesPercent: 44,
      noPercent: 56,
      totalPool: "$38.0K",
      daysLeft: "54d 17h",
      participants: 31,
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      <div className="max-w-md mx-auto md:max-w-md lg:max-w-md xl:max-w-md">
        <HeaderBar />
        <div className="p-4">
          {samplePredictions.map((prediction, index) => (
            <PredictionCard key={index} {...prediction} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
