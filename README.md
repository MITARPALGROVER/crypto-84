# CRYPTO-84 🕹️ Retro Terminal

![Version](https://img.shields.io/badge/version-2.0_Vaporwave-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Status](https://img.shields.io/badge/status-active-success)
![Style](https://img.shields.io/badge/style-Windows95_Vaporwave-ff69b4)

**A stunning retro-futuristic crypto portfolio tracker with vibrant Windows 95 and vaporwave aesthetics** 💎✨

## 🎨 Design Philosophy

CRYPTO-84 v2.0 is a visual love letter to the golden age of personal computing, reimagined through the lens of vaporwave
culture. Imagine if Windows 95 and cryptocurrency had a baby in a Miami nightclub — this is what you'd get:

- **🌈 Vaporwave Color Palette**: Pink, purple, cyan, and yellow gradients everywhere
- **💎 Windows 95 3D Effects**: Beveled borders, inset shadows, and chunky buttons
- **🎪 Playful Interface**: Emoji icons, colorful cards, and smooth animations
- **✨ Modern UX**: Responsive design with delightful hover effects
- **🖼️ Pastel Window Backgrounds**: Each card has its own soft color scheme
- **🎮 Nostalgic Typography**: Classic monospace fonts that evoke 80s/90s computing

## ✨ Features

### 📊 **Real-Time Market Data**
- Live cryptocurrency prices from CoinGecko API
- Support for BTC, ETH, ADA, DOT, SOL, DOGE
- 24-hour change tracking with 📈📉 indicators
- Auto-refresh every 30 seconds
- Colorful market feed cards with hover effects

### 💼 **Portfolio Management**

- Track your crypto holdings with beautiful visual cards
- Real-time portfolio valuation with gradient text
- Asset allocation display
- Transaction history with timestamps
- Sample data included to see it in action

### ⌨️ **Command Terminal**

- Interactive command-line interface with cyan background
- Type commands to interact with the system
- Beautiful box-drawing character frames
- Color-coded feedback (✅ green for success, ❌ pink for errors)
- Available commands:
    - `help` - Display all available commands in a fancy box
    - `price` - Show current market prices with emojis
    - `portfolio` - View your holdings in a colored box
    - `add [SYMBOL] [AMOUNT]` - Add crypto to portfolio (e.g., `add BTC 1.5`)
    - `remove [SYMBOL]` - Remove crypto from portfolio
    - `wallet` - Display wallet information
    - `stats` - Show system statistics
    - `about` - Learn about CRYPTO-84 💎
    - `matrix` - Enter Matrix mode with emojis!
    - `clear` - Clear terminal screen

### 🎨 **Visual Design Elements**

- **4 colorful window cards** each with unique gradient title bars:
    - 💼 Portfolio (Pink gradient + pink background)
    - 📊 Market Feed (Cyan gradient + cyan background)
    - 📜 Transactions (Yellow/orange gradient + yellow background)
    - 🔐 Wallet (Purple gradient + lavender background)
- **3D beveled borders** on all windows
- **Window control dots** (decorative)
- **Rotating diamond** 💎 in the header
- **Gradient scrollbars** (pink to purple)
- **Purple-pink gradient background** with subtle texture

### 🔐 **Wallet Features**
- Generate random wallet addresses
- Simulate wallet connections with visual feedback
- Display wallet status with emojis
- Button changes color when connected! 🟢

### 📱 **Responsive Design**

- Works beautifully on desktop and mobile
- Adaptive grid layout
- Mobile-optimized terminal
- Touch-friendly buttons

## 🚀 Getting Started

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/crypto-84.git
   cd crypto-84
   ```

2. **Open in browser**
    - Simply open `index.html` in your web browser
    - No build process or dependencies required!
    - Works offline (except for live price data)

### Usage

1. **Command Terminal**
    - Type commands in the cyan terminal at the top
    - Press Enter to execute
    - Try `help` to see all available commands in a beautiful box!

2. **Portfolio Management**
   ```
   add BTC 0.5
   add ETH 2.5
   portfolio
   remove BTC
   ```

3. **Interactive Elements**
    - Hover over cards to see them lift up ✨
    - Click buttons to see 3D press effect
    - Watch market items slide on hover

4. **Wallet Operations**
    - Click "🔗 CONNECT" to simulate wallet connection
    - Click "✨ GENERATE" to create a new address
    - Watch the button change color when connected!

## 🎮 Demo Commands

Try these commands to explore the beautiful interface:

```bash
> help               # Show all commands in a fancy box
> about              # Learn about CRYPTO-84
> price              # Display current prices with 📈📉 indicators
> add BTC 1.5        # Add 1.5 Bitcoin with success animation
> add ETH 5          # Add 5 Ethereum
> portfolio          # View your holdings in a colored box
> matrix             # Enter the Matrix with emojis! 🔮
> stats              # System statistics with emoji icons
> wallet             # Wallet info
> clear              # Clear terminal
```

## 🛠️ Technology Stack

- **Pure HTML5**: Semantic markup
- **CSS3**: Custom properties, gradients, animations, flexbox, grid
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **CoinGecko API**: Real-time crypto prices
- **Google Fonts**: VT323 & Share Tech Mono

## 🎨 Color Palette

### Vaporwave Gradient Background

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
```

### Window Colors

- **Pink Card**: `#ffccff` (Portfolio)
- **Cyan Card**: `#ccffff` (Market Feed)
- **Yellow Card**: `#ffffcc` (Transactions)
- **Purple Card**: `#e0b0ff` (Wallet)

### Accent Colors

- **Primary Pink**: `#ff6b9d`
- **Primary Purple**: `#9d4edd`
- **Primary Cyan**: `#00d9ff`
- **Primary Yellow**: `#ffd60a`

## 📋 Browser Support

- ✅ Chrome/Edge (recommended for best experience)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Mobile browsers

## 🎯 Use Cases

- **Portfolio Tracker**: Monitor your crypto investments in style 💎
- **Design Showcase**: Display your UI/UX skills with stunning visuals
- **Learning Tool**: Understand command-line interfaces the fun way
- **Art Project**: Showcase retrofuturistic design
- **Conversation Starter**: Guaranteed to turn heads! 👀

## 🆕 What's New in Version 2.0

### Complete Visual Overhaul

- 🌈 **Vaporwave aesthetic** replacing dark terminal
- 💎 **Windows 95 3D effects** on all elements
- ✨ **Emoji integration** throughout
- 🎨 **Gradient text** for stats and values
- 🎪 **Colorful window cards** with unique backgrounds
- 📦 **Box-drawing characters** for command output
- 🔮 **Enhanced animations** and hover effects

See [CHANGELOG.md](CHANGELOG.md) for full details!

## 🎨 Customization

### Change Card Colors

Edit the CSS variables in `styles.css`:

```css
.retro-card:nth-child(1) .card-content {
    background: var(--window-pink);  /* Change to your color */
}
```

### Add More Cryptocurrencies

Edit the API call in `script.js`:

```javascript
const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,your-coin&vs_currencies=usd&include_24hr_change=true');
```

### Modify Gradient Background

Edit in `styles.css`:

```css
body {
    background: linear-gradient(135deg, #your-color1, #your-color2, #your-color3);
}
```

## 🔮 Future Enhancements

Potential features to add:

- [ ] Historical price charts (ASCII-style with colors)
- [ ] Multiple portfolio support
- [ ] Export data to CSV
- [ ] More terminal commands
- [ ] Sound effects (keyboard clicks, beeps)
- [ ] Save portfolio to localStorage
- [ ] Additional color themes (toggle between vaporwave and other aesthetics)
- [ ] Network visualization with SVG
- [ ] News feed integration
- [ ] Dark mode variant
- [ ] More emoji animations

## 📝 License

MIT License - Feel free to use, modify, and distribute!

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs 🐛
- Suggest features 💡
- Submit pull requests 🔀
- Share your customizations 🎨

## 👨‍💻 Author

Created with ❤️, nostalgia, and way too much caffeine ☕

## 🙏 Credits

- **Fonts**: Google Fonts (VT323, Share Tech Mono)
- **API**: CoinGecko
- **Inspiration**:
    - Windows 95 interface design
    - Vaporwave aesthetics
    - Y2K nostalgia
    - Cyberpunk culture
    - Retrofuturism movement

## 🌟 Screenshots

### Main Interface

- Vibrant purple-pink gradient background
- 4 colorful window cards with 3D effects
- Command terminal with cyan background
- Emoji icons everywhere 💎📊📜🔐

### Command Output

- Beautiful box-drawing character frames
- Color-coded messages (green success, pink error)
- Emoji feedback throughout
- Professional yet playful

---

**Remember**: The future was yesterday, and yesterday has never looked so FABULOUS! 💎✨🌈

```
   ██████╗██████╗ ██╗   ██╗██████╗ ████████╗ ██████╗       █████╗ ██╗  ██╗
  ██╔════╝██╔══██╗╚██╗ ██╔╝██╔══██╗╚══██╔══╝██╔═══██╗     ██╔══██╗██║  ██║
  ██║     ██████╔╝ ╚████╔╝ ██████╔╝   ██║   ██║   ██║     ╚█████╔╝███████║
  ██║     ██╔══██╗  ╚██╔╝  ██╔═══╝    ██║   ██║   ██║     ██╔══██╗╚════██║
  ╚██████╗██║  ██║   ██║   ██║        ██║   ╚██████╔╝     ╚█████╔╝     ██║
   ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝        ╚═╝    ╚═════╝       ╚════╝      ╚═╝
```

**💎 Windows 95 meets Vaporwave meets Cryptocurrency 🚀**

