import { Market } from '../types';
import { ContractService, Prediction } from '../services/contractService';
import { AIQuestionGenerator, AIQuestion } from '../services/aiQuestionGenerator';
import { AutomationService, AutomationConfig } from '../services/automationService';

export class MarketController {
    private contractService: ContractService;
    private aiGenerator: AIQuestionGenerator;
    private automationService: AutomationService | null = null;

    constructor() {
        try {
            this.contractService = new ContractService();
            this.aiGenerator = new AIQuestionGenerator();
            
            // Initialize automation service with default config
            const defaultConfig: AutomationConfig = {
                eventGenerationInterval: '0 */6 * * *', // Every 6 hours
                resolutionCheckInterval: '*/15 * * * *', // Every 15 minutes
                maxEventsPerGeneration: 5,
                enableFootballEvents: true,
                enableCryptoEvents: true,
                enableDeFiEvents: true
            };
            
            this.automationService = new AutomationService(this.contractService, defaultConfig);
        } catch (error) {
            console.error('Failed to initialize services:', error);
            this.contractService = null as any;
            this.aiGenerator = null as any;
        }
    }

    // Get all predictions from smart contract
    async getAllMarkets() {
        try {
            if (this.contractService) {
                const predictions = await this.contractService.getAllPredictions();
                return predictions.map(prediction => ({
                    id: prediction.id.toString(),
                    title: prediction.title,
                    description: prediction.description,
                    odds: this.calculateOdds(prediction.yesStake, prediction.noStake),
                    state: prediction.resolved ? 'closed' : 'open',
                    category: prediction.category,
                    deadline: prediction.deadline,
                    totalPool: prediction.totalPool,
                    yesStake: prediction.yesStake,
                    noStake: prediction.noStake,
                    updateState: function(newState: 'open' | 'closed') {
                        this.state = newState;
                    }
                }));
            } else {
                // Fallback to empty array if contract not available
                return [];
            }
        } catch (error) {
            console.error('Error fetching markets from contract:', error);
            return [];
        }
    }

    // Get a specific prediction from smart contract
    async getMarket(id: number) {
        try {
            if (this.contractService) {
                const prediction = await this.contractService.getPrediction(id);
                if (prediction) {
                    return {
                        id: prediction.id.toString(),
                        title: prediction.title,
                        description: prediction.description,
                        odds: this.calculateOdds(prediction.yesStake, prediction.noStake),
                        state: prediction.resolved ? 'closed' : 'open',
                        category: prediction.category,
                        deadline: prediction.deadline,
                        totalPool: prediction.totalPool,
                        yesStake: prediction.yesStake,
                        noStake: prediction.noStake,
                        updateState: function(newState: 'open' | 'closed') {
                            this.state = newState;
                        }
                    };
                }
            }
            return null;
        } catch (error) {
            console.error('Error fetching market from contract:', error);
            return null;
        }
    }

    // Create a new prediction (admin function)
    async createMarket(title: string, description: string, category: string, deadline: number, oracleCategory: string) {
        try {
            if (this.contractService) {
                const tx = await this.contractService.createPrediction(
                    title,
                    description,
                    category,
                    deadline,
                    oracleCategory
                );
                return {
                    success: true,
                    transactionHash: tx.hash,
                    message: 'Prediction created successfully'
                };
            } else {
                throw new Error('Contract service not available');
            }
        } catch (error) {
            console.error('Error creating market:', error);
            throw new Error('Failed to create prediction');
        }
    }

    // Generate AI questions
    async generateAIEvents(category?: string) {
        try {
            if (!this.aiGenerator) {
                throw new Error('AI generator not available');
            }

            let questions: AIQuestion[] = [];

            if (category) {
                switch (category.toLowerCase()) {
                    case 'football':
                        questions = await this.aiGenerator.generateSportsQuestions();
                        break;
                    case 'crypto':
                        questions = await this.aiGenerator.generateCryptoQuestions();
                        break;
                    case 'defi':
                        questions = await this.aiGenerator.generateDeFiQuestions();
                        break;
                    case 'farcaster':
                        questions = await this.aiGenerator.generateFarcasterQuestions();
                        break;
                    default:
                        questions = await this.aiGenerator.generateAllQuestions();
                }
            } else {
                questions = await this.aiGenerator.generateAllQuestions();
            }

            return {
                success: true,
                events: questions,
                count: questions.length,
                message: `Generated ${questions.length} AI questions`
            };
        } catch (error) {
            console.error('Error generating AI questions:', error);
            throw new Error('Failed to generate AI questions');
        }
    }

    // Create AI questions on blockchain
    async createAIEvents(category?: string, maxEvents: number = 3) {
        try {
            const result = await this.generateAIEvents(category);
            const questions = result.events.slice(0, maxEvents);
            const createdQuestions = [];

            for (const question of questions) {
                if (this.aiGenerator.validateQuestion(question)) {
                    try {
                        const result = await this.createMarket(
                            question.title,
                            question.description,
                            question.category,
                            question.deadline,
                            question.oracleCategory
                        );
                        createdQuestions.push({
                            question: question,
                            result: result
                        });
                    } catch (error) {
                        console.error(`Failed to create question: ${question.title}`, error);
                    }
                }
            }

            return {
                success: true,
                createdEvents: createdQuestions,
                count: createdQuestions.length,
                message: `Created ${createdQuestions.length} AI questions`
            };
        } catch (error) {
            console.error('Error creating AI questions:', error);
            throw new Error('Failed to create AI questions');
        }
    }

    // Resolve a prediction (admin function)
    async resolvePrediction(id: number, outcome: boolean) {
        try {
            if (this.contractService) {
                const tx = await this.contractService.resolvePrediction(id, outcome);
                return {
                    success: true,
                    transactionHash: tx.hash,
                    message: 'Prediction resolved successfully'
                };
            } else {
                throw new Error('Contract service not available');
            }
        } catch (error) {
            console.error('Error resolving prediction:', error);
            throw new Error('Failed to resolve prediction');
        }
    }

    // Get contract statistics
    async getContractStats() {
        try {
            if (this.contractService) {
                return await this.contractService.getContractStats();
            } else {
                return {
                    totalPredictions: 0,
                    totalBuilderFees: '0',
                    totalVolume: '0'
                };
            }
        } catch (error) {
            console.error('Error fetching contract stats:', error);
            return {
                totalPredictions: 0,
                totalBuilderFees: '0',
                totalVolume: '0'
            };
        }
    }

    // Get user's stake in a prediction
    async getUserStake(predictionId: number, userAddress: string) {
        try {
            if (this.contractService) {
                return await this.contractService.getUserStake(predictionId, userAddress);
            } else {
                return null;
            }
        } catch (error) {
            console.error('Error fetching user stake:', error);
            return null;
        }
    }

    // Automation service methods
    async startAutomation() {
        try {
            if (this.automationService) {
                this.automationService.start();
                return {
                    success: true,
                    message: 'Automation service started successfully'
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error starting automation:', error);
            throw new Error('Failed to start automation');
        }
    }

    async stopAutomation() {
        try {
            if (this.automationService) {
                this.automationService.stop();
                return {
                    success: true,
                    message: 'Automation service stopped successfully'
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error stopping automation:', error);
            throw new Error('Failed to stop automation');
        }
    }

    async getAutomationStatus() {
        try {
            if (this.automationService) {
                return {
                    success: true,
                    status: this.automationService.getStatus()
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error getting automation status:', error);
            throw new Error('Failed to get automation status');
        }
    }

    async getApiUsageStats() {
        try {
            if (this.automationService) {
                const stats = this.automationService.getApiUsageStats();
                return {
                    success: true,
                    stats: stats
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error getting API usage stats:', error);
            throw new Error('Failed to get API usage stats');
        }
    }

    async updateAutomationConfig(config: Partial<AutomationConfig>) {
        try {
            if (this.automationService) {
                this.automationService.updateConfig(config);
                return {
                    success: true,
                    message: 'Automation configuration updated successfully'
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error updating automation config:', error);
            throw new Error('Failed to update automation configuration');
        }
    }

    async manualEventGeneration() {
        try {
            if (this.automationService) {
                await this.automationService.manualEventGeneration();
                return {
                    success: true,
                    message: 'Manual event generation completed'
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error in manual event generation:', error);
            throw new Error('Failed to generate events manually');
        }
    }

    async manualResolutionCheck() {
        try {
            if (this.automationService) {
                await this.automationService.manualResolutionCheck();
                return {
                    success: true,
                    message: 'Manual resolution check completed'
                };
            } else {
                throw new Error('Automation service not available');
            }
        } catch (error) {
            console.error('Error in manual resolution check:', error);
            throw new Error('Failed to check resolutions manually');
        }
    }

    // Place a bet (this would typically be done from the frontend directly)
    async placeBet(marketId: number, amount: number) {
        // This is a placeholder - actual betting should be done from frontend
        // as it requires user signature
        return {
            marketId,
            amount,
            status: 'Bet placement requires user signature - use frontend',
        };
    }

    // Calculate odds based on yes/no stakes
    private calculateOdds(yesStake: string, noStake: string): number {
        const yes = parseFloat(yesStake);
        const no = parseFloat(noStake);
        const total = yes + no;
        
        if (total === 0) return 2.0; // Default odds if no stakes
        
        // Calculate implied probability
        const yesProbability = yes / total;
        const odds = 1 / yesProbability;
        
        return Math.max(1.1, Math.min(10.0, odds)); // Clamp between 1.1 and 10.0
    }
}