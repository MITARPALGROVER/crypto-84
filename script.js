// ============================================
// CRYPTO-84 RETRO TERMINAL SCRIPT
// Enhanced Vaporwave Edition
// ============================================

class Crypto84Terminal {
    constructor() {
        this.portfolio = {
            assets: [],
            totalValue: 0,
            change24h: 0
        };
        this.transactions = [];
        this.marketData = {};
        this.walletAddress = null;
        this.commands = {
            'help': this.showHelp.bind(this),
            'price': this.showPrice.bind(this),
            'portfolio': this.showPortfolio.bind(this),
            'add': this.addAsset.bind(this),
            'remove': this.removeAsset.bind(this),
            'clear': this.clearScreen.bind(this),
            'wallet': this.showWallet.bind(this),
            'theme': this.changeTheme.bind(this),
            'matrix': this.matrixMode.bind(this),
            'stats': this.showStats.bind(this),
            'about': this.showAbout.bind(this)
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateTime();
        this.fetchMarketData();
        this.generateSampleData();
        
        // Update time every second
        setInterval(() => this.updateTime(), 1000);
        
        // Update market data every 30 seconds
        setInterval(() => this.fetchMarketData(), 30000);
    }

    setupEventListeners() {
        const commandInput = document.getElementById('command-input');
        const connectWallet = document.getElementById('connect-wallet');
        const generateAddress = document.getElementById('generate-address');

        commandInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processCommand(e.target.value);
                e.target.value = '';
            }
        });

        connectWallet.addEventListener('click', () => this.connectWallet());
        generateAddress.addEventListener('click', () => this.generateAddress());
        
        // Add card hover sound effect (visual feedback)
        document.querySelectorAll('.retro-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'all 0.2s ease';
            });
        });
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const dateString = now.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        
        document.getElementById('current-time').textContent = `⏰ ${dateString} ${timeString}`;
    }

    async fetchMarketData() {
        try {
            // Using CoinGecko API for real crypto prices
            const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano,polkadot,solana,dogecoin&vs_currencies=usd&include_24hr_change=true');
            const data = await response.json();
            
            this.marketData = {
                'BTC': { price: data.bitcoin.usd, change: data.bitcoin.usd_24h_change },
                'ETH': { price: data.ethereum.usd, change: data.ethereum.usd_24h_change },
                'ADA': { price: data.cardano.usd, change: data.cardano.usd_24h_change },
                'DOT': { price: data.polkadot.usd, change: data.polkadot.usd_24h_change },
                'SOL': { price: data.solana.usd, change: data.solana.usd_24h_change },
                'DOGE': { price: data.dogecoin.usd, change: data.dogecoin.usd_24h_change }
            };
            
            this.updateMarketFeed();
            this.calculatePortfolioValue();
            
        } catch (error) {
            console.error('Error fetching market data:', error);
            this.useFallbackData();
        }
    }

    useFallbackData() {
        this.marketData = {
            'BTC': { price: 45000, change: 2.5 },
            'ETH': { price: 3200, change: 1.8 },
            'ADA': { price: 0.52, change: -0.5 },
            'DOT': { price: 7.8, change: 3.2 },
            'SOL': { price: 98, change: 5.1 },
            'DOGE': { price: 0.08, change: -1.2 }
        };
        this.updateMarketFeed();
    }

    updateMarketFeed() {
        const feedElement = document.getElementById('market-feed');
        let html = '';
        
        for (const [symbol, data] of Object.entries(this.marketData)) {
            const changeClass = data.change >= 0 ? 'change-positive' : 'change-negative';
            const changeSign = data.change >= 0 ? '+' : '';
            
            html += `
                <div class="market-item">
                    <span class="crypto-symbol">${symbol}</span>
                    <span class="crypto-price">$${data.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 6})}</span>
                    <span class="${changeClass}">${changeSign}${data.change.toFixed(2)}%</span>
                </div>
            `;
        }
        
        feedElement.innerHTML = html;
    }

    generateSampleData() {
        // Add sample portfolio assets
        this.portfolio.assets = [
            { symbol: 'BTC', amount: 0.5, name: 'Bitcoin' },
            { symbol: 'ETH', amount: 2.5, name: 'Ethereum' },
            { symbol: 'ADA', amount: 1000, name: 'Cardano' }
        ];
        
        // Add sample transactions
        this.transactions = [
            { type: 'BUY', symbol: 'BTC', amount: 0.5, time: '2024-01-15 14:32' },
            { type: 'BUY', symbol: 'ETH', amount: 2.5, time: '2024-01-14 09:15' },
            { type: 'SELL', symbol: 'DOGE', amount: 500, time: '2024-01-13 18:45' }
        ];
        
        this.updateTransactionList();
        this.calculatePortfolioValue();
    }

    calculatePortfolioValue() {
        let totalValue = 0;
        let totalChange = 0;
        
        this.portfolio.assets.forEach(asset => {
            const marketInfo = this.marketData[asset.symbol];
            if (marketInfo) {
                const assetValue = asset.amount * marketInfo.price;
                totalValue += assetValue;
                totalChange += (marketInfo.change * assetValue) / 100;
            }
        });
        
        this.portfolio.totalValue = totalValue;
        this.portfolio.change24h = totalValue > 0 ? (totalChange / totalValue) * 100 : 0;
        
        document.getElementById('total-value').textContent = `$${totalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        
        const changeElement = document.getElementById('change-24h');
        const changeSign = this.portfolio.change24h >= 0 ? '+' : '';
        changeElement.textContent = `${changeSign}${this.portfolio.change24h.toFixed(2)}%`;
        changeElement.className = this.portfolio.change24h >= 0 ? 'stat-value change-positive' : 'stat-value change-negative';
        
        document.getElementById('asset-count').textContent = this.portfolio.assets.length;
    }

    updateTransactionList() {
        const listElement = document.getElementById('transaction-list');
        
        if (this.transactions.length === 0) {
            listElement.innerHTML = '<div class="empty-state">NO TRANSACTIONS</div>';
            return;
        }
        
        let html = '';
        this.transactions.slice(-5).reverse().forEach(tx => {
            html += `
                <div class="transaction-item">
                    <div>
                        <span class="tx-type">${tx.type}</span>
                        <span> ${tx.symbol} </span>
                        <span class="tx-amount">${tx.amount}</span>
                    </div>
                    <div class="tx-time">⏱️ ${tx.time}</div>
                </div>
            `;
        });
        
        listElement.innerHTML = html;
    }

    processCommand(command) {
        const bootSeq = document.querySelector('.boot-sequence');
        const parts = command.trim().toLowerCase().split(' ');
        const cmd = parts[0];
        
        if (command.trim() === '') return;
        
        // Add command to boot sequence with styling
        bootSeq.innerHTML += `<p style="color: #9d4edd; font-weight: bold;">> ${command}</p>`;
        
        if (this.commands[cmd]) {
            this.commands[cmd](parts.slice(1));
        } else {
            bootSeq.innerHTML += `<p style="color: #ff1a75; font-weight: bold;">❌ ERROR: Unknown command '${cmd}'. Type 'help' for available commands.</p>`;
        }
        
        // Auto-scroll
        bootSeq.scrollTop = bootSeq.scrollHeight;
    }

    showHelp() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `
            <p style="color: #ffd60a; font-weight: bold;">╔═══════════════════════════════════════╗</p>
            <p style="color: #00d9ff; font-weight: bold;">║  📚 AVAILABLE COMMANDS:               ║</p>
            <p style="color: #ffd60a; font-weight: bold;">╠═══════════════════════════════════════╣</p>
            <p>║  help      - Show this help message   ║</p>
            <p>║  price     - Show crypto prices       ║</p>
            <p>║  portfolio - Show your portfolio      ║</p>
            <p>║  add       - Add asset (add BTC 1.5)  ║</p>
            <p>║  remove    - Remove asset (remove BTC)║</p>
            <p>║  wallet    - Show wallet info         ║</p>
            <p>║  stats     - Show system statistics   ║</p>
            <p>║  about     - About CRYPTO-84          ║</p>
            <p>║  clear     - Clear terminal           ║</p>
            <p style="color: #ffd60a; font-weight: bold;">╚═══════════════════════════════════════╝</p>
        `;
    }

    showPrice(args) {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╔═══════════════════════════════════════╗</p>`;
        bootSeq.innerHTML += `<p style="color: #00d9ff; font-weight: bold;">║  💹 CURRENT MARKET PRICES:            ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╠═══════════════════════════════════════╣</p>`;
        
        for (const [symbol, data] of Object.entries(this.marketData)) {
            const changeSign = data.change >= 0 ? '+' : '';
            const emoji = data.change >= 0 ? '📈' : '📉';
            bootSeq.innerHTML += `<p>║  ${emoji} ${symbol}: $${data.price.toLocaleString()} (${changeSign}${data.change.toFixed(2)}%) ║</p>`;
        }
        
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╚═══════════════════════════════════════╝</p>`;
    }

    showPortfolio() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╔═══════════════════════════════════════╗</p>`;
        bootSeq.innerHTML += `<p style="color: #ff6b9d; font-weight: bold;">║  💼 YOUR PORTFOLIO:                   ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╠═══════════════════════════════════════╣</p>`;
        
        if (this.portfolio.assets.length === 0) {
            bootSeq.innerHTML += `<p>║  No assets in portfolio               ║</p>`;
        } else {
            this.portfolio.assets.forEach(asset => {
                const marketInfo = this.marketData[asset.symbol];
                const value = marketInfo ? asset.amount * marketInfo.price : 0;
                bootSeq.innerHTML += `<p>║  💎 ${asset.symbol}: ${asset.amount} ($${value.toLocaleString(undefined, {minimumFractionDigits: 2})})  ║</p>`;
            });
            bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">║  💰 TOTAL: $${this.portfolio.totalValue.toLocaleString(undefined, {minimumFractionDigits: 2})}              ║</p>`;
        }
        
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╚═══════════════════════════════════════╝</p>`;
    }

    addAsset(args) {
        const bootSeq = document.querySelector('.boot-sequence');
        
        if (args.length < 2) {
            bootSeq.innerHTML += `<p style="color: #ff1a75; font-weight: bold;">❌ ERROR: Usage: add [SYMBOL] [AMOUNT]</p>`;
            return;
        }
        
        const symbol = args[0].toUpperCase();
        const amount = parseFloat(args[1]);
        
        if (isNaN(amount) || amount <= 0) {
            bootSeq.innerHTML += `<p style="color: #ff1a75; font-weight: bold;">❌ ERROR: Invalid amount</p>`;
            return;
        }
        
        if (!this.marketData[symbol]) {
            bootSeq.innerHTML += `<p style="color: #ff1a75; font-weight: bold;">❌ ERROR: Unknown symbol '${symbol}'</p>`;
            return;
        }
        
        const existingAsset = this.portfolio.assets.find(a => a.symbol === symbol);
        
        if (existingAsset) {
            existingAsset.amount += amount;
        } else {
            this.portfolio.assets.push({ symbol, amount, name: symbol });
        }
        
        this.transactions.push({
            type: 'BUY',
            symbol,
            amount,
            time: new Date().toLocaleString()
        });
        
        bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">✅ SUCCESS: Added ${amount} ${symbol} to portfolio 💎</p>`;
        
        this.calculatePortfolioValue();
        this.updateTransactionList();
    }

    removeAsset(args) {
        const bootSeq = document.querySelector('.boot-sequence');
        
        if (args.length < 1) {
            bootSeq.innerHTML += `<p style="color: #ff1a75; font-weight: bold;">❌ ERROR: Usage: remove [SYMBOL]</p>`;
            return;
        }
        
        const symbol = args[0].toUpperCase();
        const index = this.portfolio.assets.findIndex(a => a.symbol === symbol);
        
        if (index === -1) {
            bootSeq.innerHTML += `<p style="color: #ff1a75; font-weight: bold;">❌ ERROR: Asset '${symbol}' not in portfolio</p>`;
            return;
        }
        
        const asset = this.portfolio.assets[index];
        this.portfolio.assets.splice(index, 1);
        
        this.transactions.push({
            type: 'SELL',
            symbol,
            amount: asset.amount,
            time: new Date().toLocaleString()
        });
        
        bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">✅ SUCCESS: Removed ${symbol} from portfolio 🗑️</p>`;
        
        this.calculatePortfolioValue();
        this.updateTransactionList();
    }

    clearScreen() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML = `
            <p>> INITIALIZING CRYPTO-84 PROTOCOL...</p>
            <p>> LOADING BLOCKCHAIN INTERFACE...</p>
            <p>> CONNECTION ESTABLISHED</p>
            <p class="blink-cursor">> READY FOR INPUT_</p>
        `;
    }

    showWallet() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╔═══════════════════════════════════════╗</p>`;
        bootSeq.innerHTML += `<p style="color: #9d4edd; font-weight: bold;">║  🔐 WALLET INFORMATION:               ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╠═══════════════════════════════════════╣</p>`;
        bootSeq.innerHTML += `<p>║  📍 Address: ${this.walletAddress || 'Not connected'}  ║</p>`;
        bootSeq.innerHTML += `<p>║  🌐 Network: MAINNET                  ║</p>`;
        bootSeq.innerHTML += `<p>║  ⚡ Status: ${this.walletAddress ? '🟢 CONNECTED' : '🔴 DISCONNECTED'}     ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╚═══════════════════════════════════════╝</p>`;
    }

    changeTheme() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #00d9ff; font-weight: bold;">🎨 Theme system removed - Now using permanent vaporwave aesthetic! ✨</p>`;
    }

    matrixMode() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">🔮 Entering Matrix mode...</p>`;
        
        // Create Matrix rain effect
        const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン💎🚀🌈✨💰';
        let matrixHTML = '<p style="color: #00ff88;">';
        
        for (let i = 0; i < 30; i++) {
            for (let j = 0; j < 60; j++) {
                matrixHTML += matrixChars[Math.floor(Math.random() * matrixChars.length)];
            }
            matrixHTML += '<br>';
        }
        matrixHTML += '</p>';
        
        bootSeq.innerHTML += matrixHTML;
        
        setTimeout(() => {
            bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">🔮 Matrix mode exited</p>`;
        }, 3000);
    }

    showStats() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╔═══════════════════════════════════════╗</p>`;
        bootSeq.innerHTML += `<p style="color: #00d9ff; font-weight: bold;">║  📊 SYSTEM STATISTICS:                ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╠═══════════════════════════════════════╣</p>`;
        bootSeq.innerHTML += `<p>║  ⏱️  Uptime: ${Math.floor(Math.random() * 1000)} hours      ║</p>`;
        bootSeq.innerHTML += `<p>║  🖥️  CPU: ${Math.floor(Math.random() * 100)}%                  ║</p>`;
        bootSeq.innerHTML += `<p>║  💾 Memory: ${Math.floor(Math.random() * 100)}%               ║</p>`;
        bootSeq.innerHTML += `<p>║  ⛓️  Blockchain sync: 100%            ║</p>`;
        bootSeq.innerHTML += `<p>║  📡 Active connections: ${Math.floor(Math.random() * 50)}        ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╚═══════════════════════════════════════╝</p>`;
    }

    showAbout() {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╔═══════════════════════════════════════╗</p>`;
        bootSeq.innerHTML += `<p style="color: #ff6b9d; font-weight: bold;">║  💎 CRYPTO-84 v1.984                  ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a;">║  A retro-futuristic crypto tracker    ║</p>`;
        bootSeq.innerHTML += `<p>║  Windows 95 meets Vaporwave 🌈        ║</p>`;
        bootSeq.innerHTML += `<p>║  The future was yesterday! 🚀         ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">╚═══════════════════════════════════════╝</p>`;
    }

    connectWallet() {
        const bootSeq = document.querySelector('.boot-sequence');
        
        if (this.walletAddress) {
            bootSeq.innerHTML += `<p style="color: #ffd60a; font-weight: bold;">⚠️ Wallet already connected</p>`;
            return;
        }
        
        bootSeq.innerHTML += `<p style="color: #00d9ff;">🔗 Connecting to wallet...</p>`;
        
        setTimeout(() => {
            this.walletAddress = '0x' + Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
            document.getElementById('wallet-address').textContent = this.walletAddress.slice(0, 10) + '...' + this.walletAddress.slice(-8);
            document.getElementById('connect-wallet').textContent = '✅ CONNECTED';
            document.getElementById('connect-wallet').style.background = 'linear-gradient(180deg, #00ff88, #00cc66)';
            document.getElementById('system-status').textContent = '🔐 WALLET CONNECTED';
            bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">✅ Wallet connected successfully! 🎉</p>`;
        }, 1500);
    }

    generateAddress() {
        const address = '0x' + Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
        document.getElementById('wallet-address').textContent = address.slice(0, 10) + '...' + address.slice(-8);
        
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #00ff88; font-weight: bold;">✨ New address generated: ${address.slice(0, 20)}... 🔐</p>`;
    }
}

// Initialize the terminal when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const terminal = new Crypto84Terminal();
    
    // Add welcome message
    setTimeout(() => {
        const bootSeq = document.querySelector('.boot-sequence');
        bootSeq.innerHTML += `<p style="color: #ff6b9d; font-weight: bold;">╔═══════════════════════════════════════╗</p>`;
        bootSeq.innerHTML += `<p style="color: #00d9ff; font-weight: bold;">║  💎 Welcome to CRYPTO-84! 🚀          ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ffd60a;">║  Type 'help' to see commands ⌨️       ║</p>`;
        bootSeq.innerHTML += `<p style="color: #ff6b9d; font-weight: bold;">╚═══════════════════════════════════════╝</p>`;
    }, 1000);
});
