import { useState, useEffect } from 'react';
import { useAccount, useContract, useProvider, useSigner } from 'wagmi';
import { ethers } from 'ethers';
import PredictionMarketABI from '../PredictionMarketABI.json';

export interface Prediction {
  id: number;
  title: string;
  description: string;
  category: string;
  deadline: number;
  totalPool: string;
  yesStake: string;
  noStake: string;
  resolved: boolean;
  outcome: boolean;
  creator: string;
}

export interface UserStake {
  yesStake: string;
  noStake: string;
  hasClaimed: boolean;
}

export const usePredictionMarket = () => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { address, isConnected } = useAccount();
  const provider = useProvider();
  const { data: signer } = useSigner();

  const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS as `0x${string}`;

  const { data: contract } = useContract({
    address: contractAddress,
    abi: PredictionMarketABI.abi,
    signerOrProvider: signer || provider,
  });

  // Get all predictions
  const fetchPredictions = async () => {
    if (!contract) return;

    try {
      setLoading(true);
      setError(null);

      // Get total number of predictions
      const stats = await contract.getContractStats();
      const totalPredictions = stats.totalPredictions.toNumber();

      const predictionsData: Prediction[] = [];

      // Fetch each prediction
      for (let i = 1; i <= totalPredictions; i++) {
        try {
          const prediction = await contract.getPrediction(i);
          predictionsData.push({
            id: prediction.id.toNumber(),
            title: prediction.title,
            description: prediction.description,
            category: prediction.category,
            deadline: prediction.deadline.toNumber(),
            totalPool: ethers.utils.formatEther(prediction.totalPool),
            yesStake: ethers.utils.formatEther(prediction.yesStake),
            noStake: ethers.utils.formatEther(prediction.noStake),
            resolved: prediction.resolved,
            outcome: prediction.outcome,
            creator: prediction.creator,
          });
        } catch (err) {
          console.log(`Prediction ${i} not found or error:`, err);
        }
      }

      setPredictions(predictionsData);
    } catch (err) {
      setError('Failed to fetch predictions');
      console.error('Error fetching predictions:', err);
    } finally {
      setLoading(false);
    }
  };

  // Place a bet
  const placeBet = async (predictionId: number, outcome: boolean, amount: string) => {
    if (!contract || !signer) {
      throw new Error('Contract or signer not available');
    }

    try {
      setLoading(true);
      setError(null);

      const amountWei = ethers.utils.parseEther(amount);
      const tx = await contract.placeBet(predictionId, outcome, { value: amountWei });
      await tx.wait();

      // Refresh predictions after bet
      await fetchPredictions();
      return tx;
    } catch (err) {
      setError('Failed to place bet');
      console.error('Error placing bet:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Get user's stake in a prediction
  const getUserStake = async (predictionId: number): Promise<UserStake | null> => {
    if (!contract || !address) return null;

    try {
      const stake = await contract.getUserStake(predictionId, address);
      return {
        yesStake: ethers.utils.formatEther(stake.yesStake),
        noStake: ethers.utils.formatEther(stake.noStake),
        hasClaimed: stake.hasClaimed,
      };
    } catch (err) {
      console.error('Error getting user stake:', err);
      return null;
    }
  };

  // Claim winnings
  const claimWinnings = async (predictionId: number) => {
    if (!contract || !signer) {
      throw new Error('Contract or signer not available');
    }

    try {
      setLoading(true);
      setError(null);

      const tx = await contract.claimWinnings(predictionId);
      await tx.wait();

      // Refresh predictions after claim
      await fetchPredictions();
      return tx;
    } catch (err) {
      setError('Failed to claim winnings');
      console.error('Error claiming winnings:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Get contract statistics
  const getContractStats = async () => {
    if (!contract) return null;

    try {
      const stats = await contract.getContractStats();
      return {
        totalPredictions: stats.totalPredictions.toNumber(),
        totalBuilderFees: ethers.utils.formatEther(stats.totalBuilderFeesAccumulated),
        totalVolume: ethers.utils.formatEther(stats.totalVolumeProcessed),
      };
    } catch (err) {
      console.error('Error getting contract stats:', err);
      return null;
    }
  };

  // Fetch predictions on mount and when contract changes
  useEffect(() => {
    if (contract) {
      fetchPredictions();
    }
  }, [contract]);

  return {
    predictions,
    loading,
    error,
    placeBet,
    getUserStake,
    claimWinnings,
    getContractStats,
    fetchPredictions,
    isConnected,
    address,
  };
};
