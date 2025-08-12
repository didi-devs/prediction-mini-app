import { AIQuestionGenerator, AIQuestion } from './aiQuestionGenerator';
import { CostEffectiveResolutionService, PredictionData } from './costEffectiveResolutionService';
import { ContractService } from './contractService';
import cron from 'node-cron';

export interface AutomationConfig {
  eventGenerationInterval: string; // Cron expression
  resolutionCheckInterval: string; // Cron expression
  maxEventsPerGeneration: number;
  enableFootballEvents: boolean;
  enableCryptoEvents: boolean;
  enableDeFiEvents: boolean;
}

export class AutomationService {
  private aiGenerator: AIQuestionGenerator;
  private resolutionService: CostEffectiveResolutionService;
  private contractService: ContractService;
  private config: AutomationConfig;
  private isRunning: boolean = false;

  constructor(contractService: ContractService, config: AutomationConfig) {
    this.aiGenerator = new AIQuestionGenerator();
    this.resolutionService = new CostEffectiveResolutionService();
    this.contractService = contractService;
    this.config = config;
  }

  /**
   * Start the automation service
   */
  start(): void {
    if (this.isRunning) {
      console.log('Automation service is already running');
      return;
    }

    this.isRunning = true;
    console.log('Starting automation service...');

    // Schedule event generation
    cron.schedule(this.config.eventGenerationInterval, async () => {
      await this.generateAndCreateEvents();
    });

    // Schedule resolution checks
    cron.schedule(this.config.resolutionCheckInterval, async () => {
      await this.checkAndResolveEvents();
    });

    console.log('Automation service started successfully');
  }

  /**
   * Stop the automation service
   */
  stop(): void {
    this.isRunning = false;
    console.log('Automation service stopped');
  }

  /**
   * Generate and create events automatically
   */
  async generateAndCreateEvents(): Promise<void> {
    try {
      console.log('Starting AI question generation...');

      const questions: AIQuestion[] = [];

      // Generate questions based on configuration
      if (this.config.enableFootballEvents) {
        const footballQuestions = await this.aiGenerator.generateSportsQuestions();
        questions.push(...footballQuestions);
      }

      if (this.config.enableCryptoEvents) {
        const cryptoQuestions = await this.aiGenerator.generateCryptoQuestions();
        questions.push(...cryptoQuestions);
      }

      if (this.config.enableDeFiEvents) {
        const defiQuestions = await this.aiGenerator.generateDeFiQuestions();
        questions.push(...defiQuestions);
      }

      // Always include Farcaster questions (they're highly relevant)
      const farcasterQuestions = await this.aiGenerator.generateFarcasterQuestions();
      questions.push(...farcasterQuestions);

      // Sort by confidence and limit the number of questions
      const sortedQuestions = questions
        .sort((a, b) => b.confidence - a.confidence)
        .slice(0, this.config.maxEventsPerGeneration);

      // Create questions on the blockchain
      let createdCount = 0;
      for (const question of sortedQuestions) {
        if (this.aiGenerator.validateQuestion(question)) {
          try {
            await this.createEventOnBlockchain(question);
            createdCount++;
            
            // Add delay between transactions to avoid rate limiting
            await this.delay(2000);
          } catch (error) {
            console.error(`Failed to create question: ${question.title}`, error);
          }
        }
      }

      console.log(`Successfully created ${createdCount} AI-generated questions automatically`);
    } catch (error) {
      console.error('Error in AI question generation:', error);
    }
  }

  /**
   * Check and resolve events that have passed their deadline
   */
  async checkAndResolveEvents(): Promise<void> {
    try {
      console.log('Checking for events to resolve...');

      const predictions = await this.contractService.getAllPredictions();
      const now = Math.floor(Date.now() / 1000);
      let resolvedCount = 0;

      for (const prediction of predictions) {
        if (!prediction.resolved && prediction.deadline <= now) {
          try {
            await this.resolveEventWithRealData(prediction);
            resolvedCount++;
            
            // Add delay between transactions
            await this.delay(3000);
          } catch (error) {
            console.error(`Failed to resolve prediction ${prediction.id}:`, error);
          }
        }
      }

      console.log(`Resolved ${resolvedCount} events automatically with real data`);
    } catch (error) {
      console.error('Error in automatic event resolution:', error);
    }
  }

  /**
   * Create an event on the blockchain
   */
  private async createEventOnBlockchain(question: AIQuestion): Promise<void> {
    try {
      // Configure oracle if needed
      await this.contractService.configureOracle(
        question.oracleCategory,
        this.getOracleAddress(question.oracleCategory),
        this.generateJobId(question.oracleCategory),
        this.getOracleFee(question.oracleCategory),
        question.apiEndpoint,
        question.dataPath,
        question.threshold ? 1 : 0
      );

      // Create the prediction
      await this.contractService.createPrediction(
        question.title,
        question.description,
        question.category,
        question.deadline,
        question.oracleCategory
      );

      console.log(`Created AI question: ${question.title} (confidence: ${question.confidence})`);
    } catch (error) {
      console.error(`Failed to create question on blockchain: ${question.title}`, error);
      throw error;
    }
  }

  /**
   * Resolve an event based on real data
   */
  private async resolveEventWithRealData(prediction: any): Promise<void> {
    try {
      // Convert prediction to PredictionData format
      const predictionData: PredictionData = {
        id: prediction.id,
        title: prediction.title,
        category: prediction.category,
        oracleCategory: prediction.oracleCategory,
        apiEndpoint: prediction.apiEndpoint || '',
        dataPath: prediction.dataPath || '',
        threshold: prediction.threshold,
        deadline: prediction.deadline
      };

      // Use the automated resolution service to get real outcome
      const resolution = await this.resolutionService.resolvePrediction(predictionData);
      
      if (this.resolutionService.validateResolution(resolution)) {
        // Resolve the prediction on the blockchain
        await this.contractService.resolvePrediction(prediction.id, resolution.outcome);
        
        console.log(`Resolved prediction ${prediction.id} with real data: ${resolution.outcome} (confidence: ${resolution.confidence})`);
        console.log(`Evidence: ${resolution.evidence}`);
      } else {
        throw new Error('Invalid resolution result');
      }
    } catch (error) {
      console.error(`Failed to resolve event ${prediction.id}:`, error);
      throw error;
    }
  }

  /**
   * Get the outcome for an event based on external data
   */
  private async getEventOutcome(category: string, oracleCategory: string): Promise<boolean> {
    // This method is kept for backward compatibility
    // The new resolveEventWithRealData method should be used instead
    console.warn('Using deprecated getEventOutcome method. Use resolveEventWithRealData instead.');
    return Math.random() > 0.5;
  }

  /**
   * Get oracle address for a category
   */
  private getOracleAddress(category: string): string {
    // In a real implementation, you would have actual oracle addresses
    // For now, return a placeholder
    const oracleAddresses: { [key: string]: string } = {
      football: '0x1234567890123456789012345678901234567890',
      crypto: '0x2345678901234567890123456789012345678901',
      defi: '0x3456789012345678901234567890123456789012'
    };
    
    return oracleAddresses[category] || oracleAddresses.crypto;
  }

  /**
   * Generate job ID for oracle
   */
  private generateJobId(category: string): string {
    return `job_${category}_${Date.now()}`;
  }

  /**
   * Get oracle fee for a category
   */
  private getOracleFee(category: string): number {
    const fees: { [key: string]: number } = {
      football: 0.1,
      crypto: 0.05,
      defi: 0.08
    };
    
    return fees[category] || 0.1;
  }

  /**
   * Utility function to add delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get automation status
   */
  getStatus(): { isRunning: boolean; config: AutomationConfig } {
    return {
      isRunning: this.isRunning,
      config: this.config
    };
  }

  /**
   * Get API usage statistics
   */
  getApiUsageStats(): {
    currentUsage: { [key: string]: number };
    limits: { [key: string]: number };
    remaining: { [key: string]: number };
  } {
    return this.resolutionService.getApiUsageStats();
  }

  /**
   * Update automation configuration
   */
  updateConfig(newConfig: Partial<AutomationConfig>): void {
    this.config = { ...this.config, ...newConfig };
    console.log('Automation configuration updated:', this.config);
  }

  /**
   * Manually trigger event generation
   */
  async manualEventGeneration(): Promise<void> {
    console.log('Manual event generation triggered');
    await this.generateAndCreateEvents();
  }

  /**
   * Manually trigger resolution check
   */
  async manualResolutionCheck(): Promise<void> {
    console.log('Manual resolution check triggered');
    await this.checkAndResolveEvents();
  }
}
