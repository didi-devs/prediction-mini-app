# 🎯 AI-Powered Prediction Market on Base

> **A decentralized prediction market platform built on Base blockchain with AI-generated events, Farcaster integration, and automated resolution systems.**

[![Base](https://img.shields.io/badge/Base-000000?style=for-the-badge&logo=base&logoColor=white)](https://base.org)
[![Farcaster](https://img.shields.io/badge/Farcaster-8A5CF6?style=for-the-badge&logo=farcaster&logoColor=white)](https://farcaster.xyz)
[![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=Ethereum&logoColor=white)](https://ethereum.org)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org)

## 🚀 **Project Overview**

This is a comprehensive prediction market platform that combines:
- **AI-powered event generation** for football, crypto, DeFi, and Farcaster trends
- **Base blockchain integration** for secure, low-cost transactions
- **Farcaster Mini App** with frame protocol support
- **Automated resolution systems** using reliable data sources
- **Smart contract architecture** with flat fee and builder fee mechanisms

## 🏗️ **Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React)                        │
│  ┌─────────────────┐ ┌─────────────────┐ ┌──────────────┐ │
│  │   Main App      │ │ Farcaster Mini  │ │   Wallet     │ │
│  │                 │ │      App        │ │  Connection  │ │
│  └─────────────────┘ └─────────────────┘ └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Node.js)                        │
│  ┌─────────────────┐ ┌─────────────────┐ ┌──────────────┐ │
│  │   API Routes    │ │   AI Services   │ │ Automation   │ │
│  │                 │ │                 │ │   Service    │ │
│  └─────────────────┘ └─────────────────┘ └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Smart Contracts (Solidity)                  │
│  ┌─────────────────┐ ┌─────────────────┐ ┌──────────────┐ │
│  │ PredictionMarket│ │   Event Logic   │ │ Resolution   │ │
│  │                 │ │                 │ │   System     │ │
│  └─────────────────┘ └─────────────────┘ └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Base Blockchain                          │
│                    (Sepolia Testnet)                       │
└─────────────────────────────────────────────────────────────┘
```

## 📁 **Project Structure**

```
prediction-mini-app/
├── 📁 prediction-contracts/          # Smart contract development
│   ├── 📁 contracts/                 # Solidity contracts
│   ├── 📁 scripts/                   # Deployment & testing scripts
│   ├── 📁 test/                      # Contract tests
│   └── 📄 hardhat.config.js          # Hardhat configuration
├── 📁 prediction-mini-app/           # Backend API server
│   ├── 📁 src/
│   │   ├── 📁 routes/                # API endpoints
│   │   ├── 📁 services/              # Business logic
│   │   └── 📁 middleware/            # Express middleware
│   ├── 📁 .well-known/               # Farcaster protocol files
│   └── 📄 app.ts                     # Express server
├── 📁 prediction-react-app/          # Frontend React application
│   ├── 📁 src/
│   │   ├── 📁 components/            # React components
│   │   ├── 📁 providers/             # Web3 providers
│   │   └── 📁 config/                # Configuration files
│   └── 📄 package.json               # Frontend dependencies
└── 📄 README.md                      # This file
```

## 🎯 **Key Features**

### **🤖 AI-Powered Event Generation**
- **Football Events**: Live scores, match outcomes, player performance
- **Crypto Predictions**: Price movements, DeFi protocol metrics
- **Farcaster Trends**: Social sentiment analysis, trending topics
- **Automated Creation**: AI generates prediction questions and outcomes

### **🟣 Farcaster Integration**
- **Mini App**: Native Farcaster application experience
- **Frame Protocol**: Interactive frames with button actions
- **Social Features**: Trending topics, user posts, real-time updates
- **Neynar API**: Comprehensive Farcaster data integration

### **⚡ Smart Contract Features**
- **Event Creation**: Customizable prediction events with deadlines
- **Betting Mechanism**: Yes/No betting with flat fee system
- **Builder Fees**: Revenue sharing for event creators
- **Automated Resolution**: Oracle-based outcome determination

### **🔗 Base Blockchain Integration**
- **Low Gas Fees**: Built on Base for cost-effective transactions
- **Fast Finality**: Optimistic rollup technology
- **Ethereum Security**: Inherits Ethereum's security model
- **Developer Friendly**: Comprehensive tooling and documentation

## 🛠️ **Technology Stack**

### **Frontend**
- **React 19** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Wagmi** - React hooks for Ethereum
- **RainbowKit** - Wallet connection UI
- **OnchainKit** - Base Mini App integration

### **Backend**
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe backend development
- **Ethers.js v6** - Ethereum library
- **Neynar SDK** - Farcaster API integration

### **Smart Contracts**
- **Solidity** - Smart contract language
- **Hardhat** - Development framework
- **OpenZeppelin** - Security libraries
- **Base Sepolia** - Testnet deployment

### **APIs & Data Sources**
- **Neynar API** - Farcaster data and interactions
- **RapidAPI Football** - Live sports data
- **CoinGecko** - Cryptocurrency price data
- **DeFi Protocols** - Real-time DeFi metrics

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+ and npm
- MetaMask or compatible wallet
- Base Sepolia testnet ETH

### **1. Clone Repository**
```bash
git clone <your-repo-url>
cd prediction-mini-app
```

### **2. Install Dependencies**
```bash
# Install smart contract dependencies
cd prediction-contracts
npm install

# Install backend dependencies
cd ../prediction-mini-app
npm install

# Install frontend dependencies
cd ../prediction-react-app
npm install
```

### **3. Environment Configuration**
```bash
# Copy environment files
cp env.example .env
cp env.backend .env
cp env.frontend .env

# Configure your API keys and private keys
```

### **4. Deploy Smart Contracts**
```bash
cd prediction-contracts
npx hardhat run scripts/simpleDeploy.js --network base-sepolia
```

### **5. Start Development Servers**
```bash
# Start backend (Terminal 1)
cd prediction-mini-app
npm run dev

# Start frontend (Terminal 2)
cd prediction-react-app
npm start
```

## 🔑 **Environment Variables**

### **Backend (.env)**
```env
# Blockchain Configuration
PRIVATE_KEY=your_private_key_here
CONTRACT_ADDRESS=0xCaA1357bEA096fe58E1Bf42B2B0336eCFc72AD5b
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org

# API Keys
NEYNAR_API_KEY=F17223B6-CD2F-43F1-A68E-D71370CB356F
RAPIDAPI_KEY=c580837f6788b9744b2f15bca61f2a56a2c9f9293aaf282
```

### **Frontend (.env)**
```env
# Smart Contract
REACT_APP_CONTRACT_ADDRESS=0xCaA1357bEA096fe58E1Bf42B2B0336eCFc72AD5b

# API Keys
REACT_APP_RAPIDAPI_KEY=your_rapidapi_key
REACT_APP_NEYNAR_API_KEY=your_neynar_key
REACT_APP_ONCHAINKIT_API_KEY=your_onchainkit_key
```

## 📊 **Smart Contract Details**

### **PredictionMarket Contract**
- **Address**: `0xCaA1357bEA096fe58E1Bf42B2B0336eCFc72AD5b`
- **Network**: Base Sepolia Testnet
- **Features**:
  - Event creation with deadlines
  - Yes/No betting mechanism
  - Flat fee collection (0.001 ETH)
  - Builder fee withdrawal
  - Automated resolution system

### **Key Functions**
```solidity
function createEvent(string memory question, uint256 deadline) external payable
function placeBet(uint256 eventId, bool prediction) external payable
function resolveEvent(uint256 eventId, bool outcome) external
function withdrawBuilderFees() external
```

## 🟣 **Farcaster Mini App Features**

### **Frame Protocol Support**
- **Frame Meta Tags**: Complete Farcaster frame compliance
- **Button Actions**: 4 interactive buttons for user engagement
- **Post URL Integration**: Frame interaction endpoints
- **State Management**: Frame state handling for complex interactions

### **Mini App Components**
- **Trending Topics**: Real-time Farcaster trend analysis
- **User Posts**: Topic-based post filtering and display
- **Prediction Generation**: AI-powered prediction creation from trends
- **Wallet Integration**: Seamless Web3 wallet connection

## 🤖 **AI Services**

### **Event Generation**
- **Football AI**: Match outcomes, player stats, team performance
- **Crypto AI**: Price predictions, DeFi metrics, market sentiment
- **Farcaster AI**: Social trend analysis, viral content prediction
- **Automated Creation**: Scheduled event generation via cron jobs

### **Data Sources**
- **Reliable APIs**: Multiple fallback sources for data integrity
- **Real-time Updates**: Live data feeds for accurate predictions
- **Historical Analysis**: Pattern recognition for better predictions
- **Cross-validation**: Multiple source verification for accuracy

## 🔒 **Security Features**

### **Smart Contract Security**
- **OpenZeppelin**: Battle-tested security libraries
- **Access Control**: Role-based permissions
- **Reentrancy Protection**: Secure transaction handling
- **Pausable**: Emergency stop functionality

### **Backend Security**
- **Helmet**: Security headers middleware
- **CORS**: Cross-origin resource sharing configuration
- **Input Validation**: Request parameter sanitization
- **Rate Limiting**: API abuse prevention

## 📈 **Performance & Scalability**

### **Optimization Strategies**
- **Gas Optimization**: Efficient smart contract design
- **Caching**: Redis-based response caching
- **CDN Ready**: Static asset optimization
- **Database Indexing**: Optimized query performance

### **Monitoring & Analytics**
- **Health Checks**: API endpoint monitoring
- **Performance Metrics**: Response time tracking
- **Error Logging**: Comprehensive error tracking
- **User Analytics**: Usage pattern analysis

## 🧪 **Testing**

### **Smart Contract Testing**
```bash
cd prediction-contracts
npx hardhat test
```

### **Backend Testing**
```bash
cd prediction-mini-app
npm test
```

### **Frontend Testing**
```bash
cd prediction-react-app
npm test
```

## 🚀 **Deployment**

### **Smart Contracts**
```bash
# Deploy to Base Sepolia
npx hardhat run scripts/simpleDeploy.js --network base-sepolia

# Deploy to Base Mainnet
npx hardhat run scripts/simpleDeploy.js --network base-mainnet
```

### **Backend Deployment**
```bash
# Build and deploy
npm run build
vercel --prod
```

### **Frontend Deployment**
```bash
# Build and deploy
npm run build
vercel --prod
```

## 📋 **Development Roadmap**

### **Phase 1: Foundation ✅**
- [x] Base MiniKit integration
- [x] Smart contract architecture
- [x] Basic prediction market functionality

### **Phase 2: Core Contracts ✅**
- [x] Event creation and betting
- [x] Resolution system
- [x] Fee collection mechanisms

### **Phase 3: AI & Data Integration ✅**
- [x] Football API integration
- [x] Crypto data sources
- [x] AI event generation

### **Phase 4: Frontend Enhancement ✅**
- [x] Farcaster Mini App
- [x] Frame integration
- [x] User experience optimization

### **Phase 5: Automation & Deployment ✅**
- [x] Cron job automation
- [x] Base Sepolia deployment
- [x] Production readiness

## 🤝 **Contributing**

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 **Useful Links**

- **Base Documentation**: [docs.base.org](https://docs.base.org)
- **Farcaster Frames**: [docs.farcaster.xyz/frames](https://docs.farcaster.xyz/developers/frames)
- **OnchainKit**: [docs.onchainkit.com](https://docs.onchainkit.com)
- **Neynar API**: [docs.neynar.com](https://docs.neynar.com)
- **Hardhat**: [hardhat.org](https://hardhat.org)

## 📞 **Support**

- **Issues**: [GitHub Issues](https://github.com/yourusername/prediction-mini-app/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/prediction-mini-app/discussions)
- **Documentation**: [Project Wiki](https://github.com/yourusername/prediction-mini-app/wiki)

---

**Built with ❤️ on Base for the Farcaster community**

*This project demonstrates the power of combining AI, blockchain technology, and social protocols to create innovative prediction markets.*
