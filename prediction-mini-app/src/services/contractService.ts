import { ethers } from 'ethers';
import PredictionMarketABI from './PredictionMarketABI.json';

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

export interface ContractStats {
  totalPredictions: number;
  totalBuilderFees: string;
  totalVolume: string;
}

export class ContractService {
  private provider: ethers.providers.JsonRpcProvider;
  private contract: ethers.Contract;
  private signer: ethers.Wallet | null;

  constructor() {
    const rpcUrl = process.env.BASE_SEPOLIA_RPC_URL || 'https://sepolia.base.org';
    const contractAddress = process.env.CONTRACT_ADDRESS;
    const privateKey = process.env.PRIVATE_KEY;

    if (!contractAddress) {
      throw new Error('CONTRACT_ADDRESS not set in environment variables');
    }

    this.provider = new ethers.providers.JsonRpcProvider(rpcUrl);
    
    if (privateKey && privateKey !== 'your_private_key_for_admin_functions') {
      this.signer = new ethers.Wallet(privateKey, this.provider);
      this.contract = new ethers.Contract(contractAddress, PredictionMarketABI.abi, this.signer);
    } else {
      this.signer = null;
      this.contract = new ethers.Contract(contractAddress, PredictionMarketABI.abi, this.provider);
    }
  }

  // Get all predictions
  async getAllPredictions(): Promise<Prediction[]> {
    try {
      const stats = await this.contract.getContractStats();
      const totalPredictions = Number(stats.totalPredictions);

      const predictions: Prediction[] = [];

      for (let i = 1; i <= totalPredictions; i++) {
        try {
          const prediction = await this.contract.getPrediction(i);
          predictions.push({
            id: Number(prediction.id),
            title: prediction.title,
            description: prediction.description,
            category: prediction.category,
            deadline: Number(prediction.deadline),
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

      return predictions;
    } catch (error) {
      console.error('Error fetching predictions:', error);
      throw new Error('Failed to fetch predictions from contract');
    }
  }

  // Get a specific prediction
  async getPrediction(id: number): Promise<Prediction | null> {
    try {
      const prediction = await this.contract.getPrediction(id);
      return {
        id: Number(prediction.id),
        title: prediction.title,
        description: prediction.description,
        category: prediction.category,
        deadline: Number(prediction.deadline),
        totalPool: ethers.utils.formatEther(prediction.totalPool),
        yesStake: ethers.utils.formatEther(prediction.yesStake),
        noStake: ethers.utils.formatEther(prediction.noStake),
        resolved: prediction.resolved,
        outcome: prediction.outcome,
        creator: prediction.creator,
      };
    } catch (error) {
      console.error('Error fetching prediction:', error);
      return null;
    }
  }

  // Create a new prediction (admin function)
  async createPrediction(
    title: string,
    description: string,
    category: string,
    deadline: number,
    oracleCategory: string
  ): Promise<ethers.ContractTransaction> {
    if (!this.signer) {
      throw new Error('Private key not configured for admin functions');
    }

    try {
      const tx = await this.contract.createPrediction(
        title,
        description,
        category,
        deadline,
        oracleCategory
      );
      return tx;
    } catch (error) {
      console.error('Error creating prediction:', error);
      throw new Error('Failed to create prediction');
    }
  }

  // Resolve a prediction (admin function)
  async resolvePrediction(id: number, outcome: boolean): Promise<ethers.ContractTransaction> {
    if (!this.signer) {
      throw new Error('Private key not configured for admin functions');
    }

    try {
      const tx = await this.contract.resolvePrediction(id, outcome);
      return tx;
    } catch (error) {
      console.error('Error resolving prediction:', error);
      throw new Error('Failed to resolve prediction');
    }
  }

  // Get contract statistics
  async getContractStats(): Promise<ContractStats> {
    try {
      const stats = await this.contract.getContractStats();
      return {
        totalPredictions: Number(stats.totalPredictions),
        totalBuilderFees: ethers.utils.formatEther(stats.totalBuilderFeesAccumulated),
        totalVolume: ethers.utils.formatEther(stats.totalVolumeProcessed),
      };
    } catch (error) {
      console.error('Error fetching contract stats:', error);
      throw new Error('Failed to fetch contract statistics');
    }
  }

  // Get user's stake in a prediction
  async getUserStake(predictionId: number, userAddress: string) {
    try {
      const stake = await this.contract.getUserStake(predictionId, userAddress);
      return {
        yesStake: ethers.utils.formatEther(stake.yesStake),
        noStake: ethers.utils.formatEther(stake.noStake),
        hasClaimed: stake.hasClaimed,
      };
    } catch (error) {
      console.error('Error fetching user stake:', error);
      return null;
    }
  }

  // Configure oracle (admin function)
  async configureOracle(
    category: string,
    oracleAddress: string,
    jobId: string,
    fee: string,
    url: string,
    path: string,
    times: number
  ): Promise<ethers.ContractTransaction> {
    if (!this.signer) {
      throw new Error('Private key not configured for admin functions');
    }

    try {
      const feeWei = ethers.utils.parseEther(fee);
      const tx = await this.contract.configureOracle(
        category,
        oracleAddress,
        jobId,
        feeWei,
        url,
        path,
        times
      );
      return tx;
    } catch (error) {
      console.error('Error configuring oracle:', error);
      throw new Error('Failed to configure oracle');
    }
  }
}

