// DIA Price Feed Consumer for Aurora Testnet
const AURORA_TESTNET_RPC = 'https://testnet.aurora.dev';
//const AGGREGATED_DATA_FEED_STORE_ADDRESS = '0xADF5aadbe080819209BF641fDf03748bb495c6f3';
const DIA_ADDRESS = '0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f'; // Example address

// ABI for AggregatedDataFeedStore contract
//const ABI = [{"inputs":[{"internalType":"address","name":"owner","type":"address"}],"stateMutability":"payable","type":"constructor"},{"inputs":[],"name":"ERC1967NonPayable","type":"error"},{"inputs":[{"internalType":"address","name":"value","type":"address"}],"name":"InvalidUpgrade","type":"error"},{"inputs":[],"name":"ProxyDeniedAdminAccess","type":"error"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"newAdmin","type":"address"}],"name":"AdminSet","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"implementation","type":"address"}],"name":"Upgraded","type":"event"},{"stateMutability":"payable","type":"fallback"}];
// ABI for DIA contract
const ABI = [{"inputs":[],"stateMutability":"nonpayable","type":"constructor"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"string","name":"key","type":"string"},{"indexed":false,"internalType":"uint128","name":"value","type":"uint128"},{"indexed":false,"internalType":"uint128","name":"timestamp","type":"uint128"}],"name":"OracleUpdate","type":"event"},{"anonymous":false,"inputs":[{"indexed":false,"internalType":"address","name":"newUpdater","type":"address"}],"name":"UpdaterAddressChange","type":"event"},{"inputs":[{"internalType":"string","name":"key","type":"string"}],"name":"getValue","outputs":[{"internalType":"uint128","name":"","type":"uint128"},{"internalType":"uint128","name":"","type":"uint128"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"string","name":"key","type":"string"},{"internalType":"uint128","name":"value","type":"uint128"},{"internalType":"uint128","name":"timestamp","type":"uint128"}],"name":"setValue","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"newOracleUpdaterAddress","type":"address"}],"name":"updateOracleUpdaterAddress","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"string","name":"","type":"string"}],"name":"values","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"}];

let provider;
let contract;

// Initialize connection
async function initializeConnection() {
    try {
        provider = new ethers.JsonRpcProvider(AURORA_TESTNET_RPC);
        contract = new ethers.Contract(DIA_ADDRESS, ABI, provider);
        console.log('Connected to Aurora Testnet');
    } catch (error) {
        console.error('Failed to initialize connection:', error);
        throw error;
    }
}

// Fetch latest price data for a specific feed
async function fetchPriceData(pair) {
    const resultsDiv = document.getElementById('results');
    
    try {
        // Show loading state
        resultsDiv.innerHTML += `<div class="loading">Fetching ${pair} data...</div>`;
        
        if (!contract) {
            await initializeConnection();
        }

        /*const feedId = FEED_IDS[pair];
        console.log(feedId);
        if (feedId === undefined) {
            throw new Error(`Feed ID not found for ${pair}`);
        }*/

        // Get latest round data
        //const latestData = await contract.getLatestRoundData(feedId);

        //const data = ethers.solidityPacked(['bytes1', 'uint128'], ['0x83', feedId]);
        
        /*const res = await provider.send('eth_call', [
        {
            to: contract.target,
            data,
        },
        'latest',
        ]);
        
        const feedData = '0x' + res.slice(66);
        const index = Number(res.slice(0, 66));
        const value = Number(feedData.slice(0, 50));
        const timestamp = Number('0x' + feedData.slice(50, 66));
        console.log(res);
        console.log(feedData, index, value, timestamp);
        
        // Format the data
        const formattedData = {
            pair: pair,
            //roundId: latestData[0].toString(),
            //price: ethers.formatUnits(latestData[1], 8), // Assuming 8 decimals
            //startedAt: new Date(Number(latestData[2]) * 1000).toLocaleString(),
            //updatedAt: new Date(Number(latestData[3]) * 1000).toLocaleString(),
            //answeredInRound: latestData[4].toString()
        };*/

        // Call getValue method from DIA contract
        const [value, timestamp] = await contract.getValue(pair);
        
        // Format the data
        const formattedData = {
            pair: pair,
            price: (Number(value) / 1e8).toFixed(8), // Convert from 8 decimals
            timestamp: new Date(Number(timestamp) * 1000).toLocaleString()
        };        

        displayPriceData(formattedData);
        
    } catch (error) {
        console.error(`Error fetching ${pair} data:`, error);
        resultsDiv.innerHTML += `<div class="error">Error fetching ${pair}: ${error.message}</div>`;
    } finally {
        // Remove loading message
        const loadingElements = document.querySelectorAll('.loading');
        loadingElements.forEach(el => el.remove());
    }
}

// Display price data in the UI
function displayPriceData(data) {
    const resultsDiv = document.getElementById('results');
    
    const priceDiv = document.createElement('div');
    priceDiv.className = 'price-data';
    priceDiv.innerHTML = `
        <h4>${data.pair}</h4>
        <p><strong>Price:</strong> $${parseFloat(data.price).toFixed(2)}</p>
        <p><strong>Last Update:</strong> ${data.timestamp}</p>
    `;
    
    resultsDiv.appendChild(priceDiv);
}


// Initialize connection when page loads
window.addEventListener('load', async () => {
    try {
        await initializeConnection();
        console.log('Dia Price Feed Consumer initialized');
    } catch (error) {
        console.error('Initialization failed:', error);
        document.getElementById('results').innerHTML = 
            `<div class="error">Failed to connect to Aurora Testnet: ${error.message}</div>`;
    }
});