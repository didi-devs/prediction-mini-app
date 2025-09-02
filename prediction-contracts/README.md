# 🎯 Prediction Market Smart Contracts

**Secure, gas-optimized prediction market smart contracts for Base blockchain with AI-generated events, oracle integration, and automated payouts.**

## 🚀 Features

### ✅ **Core Functionality**
- **AI-Generated Events**: Automated prediction creation with YES/NO outcomes
- **Secure Betting**: Flat fee per bet with escrow mechanism
- **Oracle Integration**: Chainlink Functions for real-world data resolution
- **Automated Payouts**: Proportional distribution among winners
- **Builder Fees**: 2% platform fee collection and withdrawal

### 🔒 **Security Features**
- **Reentrancy Protection**: OpenZeppelin ReentrancyGuard
- **Access Control**: Owner-only admin functions
- **Pausable**: Emergency pause functionality
- **SafeMath**: Overflow protection (Solidity 0.8+)
- **Input Validation**: Comprehensive parameter checks
- **Emergency Withdraw**: Owner can recover funds if needed

### ⚡ **Gas Optimization**
- **Compiler Optimization**: 200 runs for maximum efficiency
- **Storage Packing**: Optimized struct layouts
- **Batch Operations**: Efficient multi-user interactions
- **Event Logging**: Minimal gas cost for important events

## 📁 Project Structure

```
prediction-contracts/
├── contracts/
│   └── PredictionMarket.sol      # Main prediction market contract
├── scripts/
│   └── deploy.js                 # Deployment script
├── test/
│   └── PredictionMarket.test.js  # Comprehensive test suite
├── hardhat.config.js             # Hardhat configuration
├── package.json                  # Dependencies and scripts
├── env.example                   # Environment variables template
└── README.md                     # This file
```

## 🛠️ Setup & Installation

### 1. **Install Dependencies**
```bash
npm install
```

### 2. **Environment Configuration**
```bash
# Copy environment template
cp env.example .env

# Edit .env with your values
PRIVATE_KEY=your_private_key_here
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
BASESCAN_API_KEY=your_basescan_api_key_here
```

### 3. **Compile Contracts**
```bash
npm run compile
```

### 4. **Run Tests**
```bash
# Run all tests
npm test

# Run with gas reporting
npm run gas

# Run with coverage
npm run test:coverage
```

## 🚀 Deployment

### **Local Development**
```bash
# Start local node
npm run node

# Deploy to local network
npm run deploy:local
```

### **Base Sepolia Testnet**
```bash
# Deploy to Base Sepolia
npm run deploy:sepolia

# Verify contract on BaseScan
npm run verify:sepolia <CONTRACT_ADDRESS>
```

### **Base Mainnet**
```bash
# Deploy to Base mainnet
npm run deploy:mainnet

# Verify contract on BaseScan
npm run verify:mainnet <CONTRACT_ADDRESS>
```

## 📋 Contract Functions

### **Core Functions**

#### `createPrediction(title, description, category, deadline, oracleCategory)`
- **Access**: Owner only
- **Purpose**: Create new AI-generated prediction event
- **Parameters**:
  - `title`: Prediction question
  - `description`: Detailed description
  - `category`: Event category (football, crypto, defi)
  - `deadline`: Unix timestamp when prediction closes
  - `oracleCategory`: Oracle configuration category

#### `placeBet(predictionId, outcome)`
- **Access**: Public (payable)
- **Purpose**: Place ETH bet on prediction outcome
- **Parameters**:
  - `predictionId`: ID of prediction to bet on
  - `outcome`: `true` for YES, `false` for NO

#### `resolvePrediction(predictionId, outcome)`
- **Access**: Owner only
- **Purpose**: Resolve prediction with oracle data
- **Parameters**:
  - `predictionId`: ID of prediction to resolve
  - `outcome`: Actual outcome (`true`/`false`)

#### `claimWinnings(predictionId)`
- **Access**: Public
- **Purpose**: Claim winnings for resolved prediction
- **Parameters**:
  - `predictionId`: ID of prediction to claim from

### **Admin Functions**

#### `configureOracle(category, oracleAddress, jobId, fee, url, path, times)`
- **Access**: Owner only
- **Purpose**: Configure oracle for data category

#### `withdrawBuilderFees()`
- **Access**: Owner only
- **Purpose**: Withdraw accumulated platform fees

#### `pause()` / `unpause()`
- **Access**: Owner only
- **Purpose**: Emergency pause/unpause contract

### **View Functions**

#### `getPrediction(predictionId)`
- Returns complete prediction details

#### `getUserStake(predictionId, user)`
- Returns user's stake in specific prediction

#### `getOracleConfig(category)`
- Returns oracle configuration for category

#### `getContractStats()`
- Returns overall contract statistics

## 🔧 Configuration

### **Contract Constants**
```solidity
MINIMUM_BET = 0.001 ETH
MAXIMUM_BET = 10 ETH
FLAT_FEE = 0.0001 ETH per bet
BUILDER_FEE_PERCENT = 2%
ORACLE_TIMEOUT = 1 hour
```

### **Oracle Setup**
The contract supports multiple oracle configurations for different data categories:

- **Football**: Live match scores and results
- **Crypto**: Price data from CoinGecko/CoinMarketCap
- **DeFi**: Protocol TVL and yield data

## 🧪 Testing

### **Test Coverage**
- ✅ **Deployment Tests**: Contract initialization and owner setup
- ✅ **Prediction Creation**: AI event generation and validation
- ✅ **Betting Logic**: YES/NO bets with fee calculations
- ✅ **Resolution System**: Oracle integration and outcome setting
- ✅ **Payout Mechanism**: Winner calculation and ETH distribution
- ✅ **Security Tests**: Reentrancy, access control, overflow protection
- ✅ **Gas Optimization**: Usage monitoring and optimization
- ✅ **Edge Cases**: Invalid inputs, deadline handling, error conditions

### **Run Specific Tests**
```bash
# Run deployment tests only
npx hardhat test --grep "Deployment"

# Run betting tests only
npx hardhat test --grep "Betting"

# Run security tests only
npx hardhat test --grep "Security"
```

## 🔒 Security Considerations

### **Audited Dependencies**
- **OpenZeppelin Contracts**: Industry-standard security
- **Chainlink Oracles**: Decentralized data feeds
- **Hardhat**: Secure development environment

### **Security Features**
- **ReentrancyGuard**: Prevents reentrancy attacks
- **Ownable**: Access control for admin functions
- **Pausable**: Emergency stop functionality
- **SafeMath**: Overflow protection
- **Input Validation**: Comprehensive parameter checks
- **Event Logging**: Transparent operation tracking

### **Best Practices**
- ✅ **Checks-Effects-Interactions**: Secure state management
- ✅ **Pull Over Push**: Users claim their own winnings
- ✅ **Fail-Safe Design**: Graceful error handling
- ✅ **Gas Optimization**: Efficient contract execution
- ✅ **Comprehensive Testing**: 100% test coverage

## 📊 Gas Optimization

### **Optimization Techniques**
- **Compiler Settings**: 200 optimization runs
- **Storage Packing**: Efficient struct layouts
- **Batch Operations**: Multi-user interactions
- **Event Optimization**: Minimal gas cost logging
- **Function Visibility**: Internal functions where possible

### **Gas Usage Examples**
```
Oracle Configuration: ~45,000 gas
Create Prediction: ~85,000 gas
Place Bet: ~65,000 gas
Resolve Prediction: ~35,000 gas
Claim Winnings: ~45,000 gas
```

## 🌐 Network Support

### **Base Blockchain**
- **Mainnet**: Chain ID 8453
- **Sepolia Testnet**: Chain ID 84532
- **Local Development**: Chain ID 31337

### **RPC Endpoints**
- **Mainnet**: `https://mainnet.base.org`
- **Sepolia**: `https://sepolia.base.org`
- **Local**: `http://localhost:8545`

## 📈 Monitoring & Analytics

### **Events**
The contract emits comprehensive events for monitoring:

```solidity
event PredictionCreated(uint256 indexed predictionId, string title, string category, uint256 deadline, address indexed creator);
event BetPlaced(uint256 indexed predictionId, address indexed user, bool outcome, uint256 amount, uint256 totalPool);
event PredictionResolved(uint256 indexed predictionId, bool outcome, uint256 totalPool, uint256 builderFees);
event WinningsClaimed(uint256 indexed predictionId, address indexed user, uint256 amount);
event BuilderFeesWithdrawn(address indexed owner, uint256 amount);
event OracleConfigUpdated(string indexed category, address oracleAddress, bytes32 jobId);
```

### **Analytics**
- **Total Predictions**: Number of created events
- **Total Volume**: ETH volume processed
- **Builder Fees**: Accumulated platform fees
- **User Activity**: Bet placement and claim patterns

## 🤝 Contributing

### **Development Workflow**
1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Make changes and add tests
4. Run test suite: `npm test`
5. Submit pull request

### **Code Standards**
- **Solidity**: Follow Solidity Style Guide
- **Testing**: 100% test coverage required
- **Documentation**: Comprehensive NatSpec comments
- **Security**: No known vulnerabilities

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### **Issues**
- **Security Issues**: Report immediately to security@example.com
- **Bug Reports**: Use GitHub Issues
- **Feature Requests**: Submit via GitHub Discussions

### **Documentation**
- **Contract API**: See function documentation above
- **Integration Guide**: Check integration examples
- **FAQ**: Common questions and answers

---

**Built with ❤️ for the Base ecosystem**
