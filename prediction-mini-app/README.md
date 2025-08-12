# Prediction Market Mini App

This is a simple prediction market application built with TypeScript and Express. The application allows users to create markets, retrieve market information, and place bets on various outcomes.

## Project Structure

```
prediction-mini-app
├── src
│   ├── app.ts                  # Entry point of the application
│   ├── controllers
│   │   └── marketController.ts  # Logic for market operations
│   ├── models
│   │   └── market.ts            # Market object structure
│   ├── routes
│   │   └── marketRoutes.ts      # API routes for market operations
│   └── types
│       └── index.ts             # Type definitions for Market and Bet
├── package.json                 # npm configuration file
├── tsconfig.json                # TypeScript configuration file
└── README.md                    # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd prediction-mini-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```

2. Access the API at `http://localhost:3000`.

## API Endpoints

- `POST /markets` - Create a new market
- `GET /markets/:id` - Retrieve market information
- `POST /markets/:id/bets` - Place a bet on a market

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.