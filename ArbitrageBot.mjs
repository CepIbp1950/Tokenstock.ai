import 'dotenv/config';
import { ethers } from 'ethers';
import WebSocket from 'ws';

console.log('🚀 Initializing Tokenstock.ai Core Arbitrage Engine...');

// Load Environment Configuration safely
const RPC_URL = process.env.RPC_URL || 'https://eth-mainnet.g.alchemy.com/v2/your-api-key';
const WEBSOCKET_FEED = process.env.PRICE_FEED_WS || 'wss://stream.binance.com:9443/ws/btcusdt@ticker';

// Initialize Provider
const provider = new ethers.JsonRpcProvider(RPC_URL);

async function initEngine() {
    try {
        const blockNumber = await provider.getBlockNumber();
        console.log(`📡 Connected to RPC Providers. Current Block: ${blockNumber}`);
        
        // Connect to real-time asset market streams
        connectMarketFeed();
    } catch (error) {
        console.error('❌ Initialization failed. Checking network routing:', error.message);
    }
}

function connectMarketFeed() {
    console.log('🔌 Connecting to real-time commodity liquidity streams...');
    const ws = new WebSocket(WEBSOCKET_FEED);

    ws.on('open', () => {
        console.log('✅ Market feed connection live. Monitoring price deltas...');
    });

    ws.on('message', (data) => {
        const marketData = JSON.parse(data);
        // Track high-frequency variations for real-world asset baselines
        console.log(`📈 Live Reference Price: $${parseFloat(marketData.c).toFixed(2)} | Delta: ${marketData.P}%`);
    });

    ws.on('error', (err) => {
        console.error('⚠️ Stream WebSocket error:', err.message);
    });

    ws.on('close', () => {
        console.log('🔄 Stream disconnected. Reconnecting in 5 seconds...');
        setTimeout(connectMarketFeed, 5000);
    });
}

// Fire up the engine
initEngine();
