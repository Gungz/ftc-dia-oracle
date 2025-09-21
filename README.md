# DIA Price Feed Consumer

A simple dApp to fetch price data from DIA price feeds on Aurora Testnet.

## Features

- Fetch latest price data for BTC/USD, ETH/USD, and DIA/USD
- Display formatted price information with timestamps
- Simple web interface with no wallet connection required
- Uses Ethers.js v6 for blockchain interaction

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Usage

- Click individual buttons to fetch specific price feeds
- Click "Get All Prices" to fetch all available price feeds
- Price data includes current price, round ID, and timestamps

## Technical Details

- **Network**: Aurora Testnet
- **Contract**: DIAOracleAddress at `0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f`
- **RPC Endpoint**: `https://testnet.aurora.dev`
- **Supported Pairs**: BTC/USD, ETH/USD, DIA/USD