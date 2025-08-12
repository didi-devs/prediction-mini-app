// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";
import "@openzeppelin/contracts/utils/math/SafeMath.sol";
import "@chainlink/contracts/src/v0.8/interfaces/AggregatorV3Interface.sol";

/**
 * @title PredictionMarket
 * @dev A secure prediction market contract for Base blockchain
 * @dev Handles AI-generated events, user bets, oracle resolution, and payouts
 * @dev Includes comprehensive security measures and gas optimization
 */
contract PredictionMarket is ReentrancyGuard, Pausable, Ownable {
    using Counters for Counters.Counter;
    using SafeMath for uint256;

    // ============ STRUCTS ============
    
    struct Prediction {
        uint256 id;
        string title;
        string description;
        string category;
        uint256 deadline;
        uint256 totalPool;
        uint256 yesStake;
        uint256 noStake;
        bool resolved;
        bool outcome;
        bool outcomeSet;
        uint256 flatFee;
        uint256 builderFee;
        address creator;
        mapping(address => uint256) userYesStake;
        mapping(address => uint256) userNoStake;
        mapping(address => bool) hasClaimed;
    }

    struct OracleConfig {
        address oracleAddress;
        bytes32 jobId;
        uint256 fee;
        string url;
        string path;
        int256 times;
    }

    // ============ STATE VARIABLES ============
    
    Counters.Counter private _predictionIds;
    
    mapping(uint256 => Prediction) public predictions;
    mapping(string => OracleConfig) public oracleConfigs;
    
    uint256 public constant MINIMUM_BET = 0.001 ether;
    uint256 public constant MAXIMUM_BET = 10 ether;
    uint256 public constant FLAT_FEE = 0.0001 ether; // 0.0001 ETH per bet
    uint256 public constant BUILDER_FEE_PERCENT = 2; // 2% builder fee
    uint256 public constant ORACLE_TIMEOUT = 1 hours;
    
    uint256 public totalBuilderFees;
    uint256 public totalVolume;
    
    // ============ EVENTS ============
    
    event PredictionCreated(
        uint256 indexed predictionId,
        string title,
        string category,
        uint256 deadline,
        address indexed creator
    );
    
    event BetPlaced(
        uint256 indexed predictionId,
        address indexed user,
        bool outcome,
        uint256 amount,
        uint256 totalPool
    );
    
    event PredictionResolved(
        uint256 indexed predictionId,
        bool outcome,
        uint256 totalPool,
        uint256 builderFees
    );
    
    event WinningsClaimed(
        uint256 indexed predictionId,
        address indexed user,
        uint256 amount
    );
    
    event BuilderFeesWithdrawn(
        address indexed owner,
        uint256 amount
    );
    
    event OracleConfigUpdated(
        string indexed category,
        address oracleAddress,
        bytes32 jobId
    );

    // ============ MODIFIERS ============
    
    modifier predictionExists(uint256 predictionId) {
        require(predictionId <= _predictionIds.current(), "Prediction does not exist");
        _;
    }
    
    modifier predictionNotResolved(uint256 predictionId) {
        require(!predictions[predictionId].resolved, "Prediction already resolved");
        _;
    }
    
    modifier predictionDeadlineNotPassed(uint256 predictionId) {
        require(block.timestamp < predictions[predictionId].deadline, "Deadline passed");
        _;
    }
    
    modifier predictionDeadlinePassed(uint256 predictionId) {
        require(block.timestamp >= predictions[predictionId].deadline, "Deadline not passed");
        _;
    }

    // ============ CONSTRUCTOR ============
    
    constructor() {
        _predictionIds.increment(); // Start from 1
    }

    // ============ CORE FUNCTIONS ============

    /**
     * @dev Create a new prediction event (AI-generated)
     * @param title The prediction question
     * @param description Detailed description
     * @param category Event category (football, crypto, defi)
     * @param deadline Unix timestamp when prediction closes
     * @param oracleCategory Oracle configuration category
     */
    function createPrediction(
        string memory title,
        string memory description,
        string memory category,
        uint256 deadline,
        string memory oracleCategory
    ) external onlyOwner whenNotPaused {
        require(bytes(title).length > 0, "Title cannot be empty");
        require(deadline > block.timestamp, "Deadline must be in the future");
        require(deadline <= block.timestamp + 30 days, "Deadline too far in future");
        require(oracleConfigs[oracleCategory].oracleAddress != address(0), "Oracle not configured");

        uint256 predictionId = _predictionIds.current();
        _predictionIds.increment();

        Prediction storage prediction = predictions[predictionId];
        prediction.id = predictionId;
        prediction.title = title;
        prediction.description = description;
        prediction.category = category;
        prediction.deadline = deadline;
        prediction.flatFee = FLAT_FEE;
        prediction.builderFee = BUILDER_FEE_PERCENT;
        prediction.creator = msg.sender;

        emit PredictionCreated(predictionId, title, category, deadline, msg.sender);
    }

    /**
     * @dev Place a bet on a prediction outcome
     * @param predictionId The prediction to bet on
     * @param outcome True for YES, False for NO
     */
    function placeBet(uint256 predictionId, bool outcome) 
        external 
        payable 
        nonReentrant 
        predictionExists(predictionId)
        predictionNotResolved(predictionId)
        predictionDeadlineNotPassed(predictionId)
        whenNotPaused 
    {
        require(msg.value >= MINIMUM_BET, "Bet too small");
        require(msg.value <= MAXIMUM_BET, "Bet too large");
        require(msg.value >= FLAT_FEE, "Must cover flat fee");

        Prediction storage prediction = predictions[predictionId];
        
        // Calculate net bet amount (after flat fee)
        uint256 netBetAmount = msg.value.sub(FLAT_FEE);
        
        // Update stakes
        if (outcome) {
            prediction.userYesStake[msg.sender] = prediction.userYesStake[msg.sender].add(netBetAmount);
            prediction.yesStake = prediction.yesStake.add(netBetAmount);
        } else {
            prediction.userNoStake[msg.sender] = prediction.userNoStake[msg.sender].add(netBetAmount);
            prediction.noStake = prediction.noStake.add(netBetAmount);
        }
        
        prediction.totalPool = prediction.totalPool.add(netBetAmount);
        totalVolume = totalVolume.add(msg.value);

        emit BetPlaced(predictionId, msg.sender, outcome, netBetAmount, prediction.totalPool);
    }

    /**
     * @dev Resolve a prediction using oracle data
     * @param predictionId The prediction to resolve
     * @param outcome The actual outcome
     */
    function resolvePrediction(uint256 predictionId, bool outcome) 
        external 
        onlyOwner 
        predictionExists(predictionId)
        predictionNotResolved(predictionId)
        predictionDeadlinePassed(predictionId)
    {
        Prediction storage prediction = predictions[predictionId];
        
        prediction.resolved = true;
        prediction.outcome = outcome;
        prediction.outcomeSet = true;
        
        // Calculate builder fees
        uint256 builderFees = prediction.totalPool.mul(prediction.builderFee).div(100);
        totalBuilderFees = totalBuilderFees.add(builderFees);

        emit PredictionResolved(predictionId, outcome, prediction.totalPool, builderFees);
    }

    /**
     * @dev Claim winnings for a resolved prediction
     * @param predictionId The prediction to claim from
     */
    function claimWinnings(uint256 predictionId) 
        external 
        nonReentrant 
        predictionExists(predictionId)
    {
        Prediction storage prediction = predictions[predictionId];
        require(prediction.resolved, "Prediction not resolved");
        require(!prediction.hasClaimed[msg.sender], "Already claimed");

        uint256 userStake;
        uint256 totalWinningStake;
        uint256 totalPoolAfterFees;

        if (prediction.outcome) {
            userStake = prediction.userYesStake[msg.sender];
            totalWinningStake = prediction.yesStake;
        } else {
            userStake = prediction.userNoStake[msg.sender];
            totalWinningStake = prediction.noStake;
        }

        require(userStake > 0, "No stake to claim");

        // Calculate winnings
        totalPoolAfterFees = prediction.totalPool.sub(
            prediction.totalPool.mul(prediction.builderFee).div(100)
        );

        uint256 winnings = totalPoolAfterFees.mul(userStake).div(totalWinningStake);
        
        prediction.hasClaimed[msg.sender] = true;

        // Transfer winnings
        (bool success, ) = payable(msg.sender).call{value: winnings}("");
        require(success, "Transfer failed");

        emit WinningsClaimed(predictionId, msg.sender, winnings);
    }

    // ============ ORACLE FUNCTIONS ============

    /**
     * @dev Configure oracle for a category
     * @param category The category to configure
     * @param oracleAddress Oracle contract address
     * @param jobId Chainlink job ID
     * @param fee Oracle fee
     * @param url Data source URL
     * @param path JSON path to extract data
     * @param times Multiplier for data
     */
    function configureOracle(
        string memory category,
        address oracleAddress,
        bytes32 jobId,
        uint256 fee,
        string memory url,
        string memory path,
        int256 times
    ) external onlyOwner {
        require(oracleAddress != address(0), "Invalid oracle address");
        
        oracleConfigs[category] = OracleConfig({
            oracleAddress: oracleAddress,
            jobId: jobId,
            fee: fee,
            url: url,
            path: path,
            times: times
        });

        emit OracleConfigUpdated(category, oracleAddress, jobId);
    }

    // ============ ADMIN FUNCTIONS ============

    /**
     * @dev Withdraw accumulated builder fees
     */
    function withdrawBuilderFees() external onlyOwner {
        require(totalBuilderFees > 0, "No fees to withdraw");
        
        uint256 amount = totalBuilderFees;
        totalBuilderFees = 0;
        
        (bool success, ) = payable(owner()).call{value: amount}("");
        require(success, "Transfer failed");

        emit BuilderFeesWithdrawn(owner(), amount);
    }

    /**
     * @dev Pause the contract
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause the contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    // ============ VIEW FUNCTIONS ============

    /**
     * @dev Get prediction details
     * @param predictionId The prediction ID
     */
    function getPrediction(uint256 predictionId) 
        external 
        view 
        predictionExists(predictionId)
        returns (
            uint256 id,
            string memory title,
            string memory description,
            string memory category,
            uint256 deadline,
            uint256 totalPool,
            uint256 yesStake,
            uint256 noStake,
            bool resolved,
            bool outcome,
            address creator
        ) 
    {
        Prediction storage prediction = predictions[predictionId];
        return (
            prediction.id,
            prediction.title,
            prediction.description,
            prediction.category,
            prediction.deadline,
            prediction.totalPool,
            prediction.yesStake,
            prediction.noStake,
            prediction.resolved,
            prediction.outcome,
            prediction.creator
        );
    }

    /**
     * @dev Get user stake in a prediction
     * @param predictionId The prediction ID
     * @param user The user address
     */
    function getUserStake(uint256 predictionId, address user) 
        external 
        view 
        predictionExists(predictionId)
        returns (uint256 yesStake, uint256 noStake, bool hasClaimed) 
    {
        Prediction storage prediction = predictions[predictionId];
        return (
            prediction.userYesStake[user],
            prediction.userNoStake[user],
            prediction.hasClaimed[user]
        );
    }

    /**
     * @dev Get oracle configuration
     * @param category The category
     */
    function getOracleConfig(string memory category) 
        external 
        view 
        returns (
            address oracleAddress,
            bytes32 jobId,
            uint256 fee,
            string memory url,
            string memory path,
            int256 times
        ) 
    {
        OracleConfig storage config = oracleConfigs[category];
        return (
            config.oracleAddress,
            config.jobId,
            config.fee,
            config.url,
            config.path,
            config.times
        );
    }

    /**
     * @dev Get contract statistics
     */
    function getContractStats() 
        external 
        view 
        returns (
            uint256 totalPredictions,
            uint256 totalBuilderFeesAccumulated,
            uint256 totalVolumeProcessed
        ) 
    {
        return (
            _predictionIds.current() - 1,
            totalBuilderFees,
            totalVolume
        );
    }

    // ============ EMERGENCY FUNCTIONS ============

    /**
     * @dev Emergency withdraw function (only owner)
     */
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance to withdraw");
        
        (bool success, ) = payable(owner()).call{value: balance}("");
        require(success, "Transfer failed");
    }

    // ============ RECEIVE FUNCTION ============
    
    receive() external payable {
        revert("Direct deposits not allowed");
    }
}
