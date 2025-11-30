<div align="center">

# 🧠 Memory Master

### *A Premium Memory Card Game with Advanced Features*

![Version](https://img.shields.io/badge/version-2.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)
![HTML5](https://img.shields.io/badge/html-5-orange.svg)
![CSS3](https://img.shields.io/badge/css-3-blue.svg)

**[Play Now](#-quick-start) • [Features](#-features) • [Screenshots](#-screenshots) • [Installation](#-installation)**

---

</div>

## ✨ Overview

**Memory Master** is a beautifully crafted, feature-rich memory card matching game built with vanilla JavaScript, HTML5, and CSS3. Experience stunning glassmorphism effects, smooth animations, multiple difficulty levels, and an immersive audio experience—all wrapped in a premium, modern interface.

> 🎮 **Challenge yourself** across three difficulty levels  
> 🎨 **Customize your experience** with four gorgeous themes  
> 🏆 **Compete for glory** on the high scores leaderboard  
> 🔊 **Enjoy immersive audio** with Web Audio API sound effects

---

## 🎯 Features

### 🎨 **Premium Visual Design**
- ✨ **Glassmorphism UI** - Frosted glass effects with backdrop blur
- 🌈 **Vibrant Gradients** - Dynamic color schemes
- 💫 **Smooth Animations** - 3D card flips, pulse effects, and shake animations
- 🎭 **4 Beautiful Themes** - Cosmic Purple, Ocean Blue, Sunset Orange, Forest Green
- 📱 **Fully Responsive** - Perfect on desktop, tablet, and mobile

### 🎮 **Gameplay Features**
- 🎯 **3 Difficulty Levels**
  - **Easy**: 4×3 grid (12 cards, 6 pairs)
  - **Medium**: 4×4 grid (16 cards, 8 pairs)
  - **Hard**: 6×4 grid (24 cards, 12 pairs)
- ⏱️ **Real-time Timer** - Track your speed
- 📊 **Move Counter** - Monitor your efficiency
- 🎊 **Victory Celebration** - Particle effects on completion

### 🔊 **Immersive Audio**
- 🎵 **Web Audio API** - Programmatically generated sounds
- 🔇 **Mute Toggle** - Control sound on/off
- 🎼 **Dynamic Sounds**
  - Card flip beeps
  - Match success chimes
  - Mismatch tones
  - Victory fanfare

### 🏆 **High Scores System**
- 📈 **Top 5 Leaderboard** - Per difficulty level
- 💾 **Persistent Storage** - Scores saved locally
- 👤 **Player Names** - Personalize your achievements
- 🗓️ **Date Tracking** - Record when scores were achieved

### ⚙️ **Advanced Settings**
- 🎨 **Theme Switcher** - Change colors instantly
- 🎚️ **Difficulty Selector** - Adjust challenge level
- 💾 **Auto-Save** - All preferences persist across sessions

---

## 📸 Screenshots

<div align="center">

### Main Game Interface
*Featuring glassmorphic design, gradient backgrounds, and smooth animations*

![Main Game Interface](screenshots/home.jpeg)

### Settings Panel
*Customize difficulty and choose from 4 beautiful themes*

![Settings Panel](screenshots/settings.jpeg)

### High Scores Leaderboard
*Track your best performances across all difficulty levels*

</div>

---

## 🚀 Quick Start

### Play Instantly
Simply open `index.html` in any modern web browser!

```bash
# Clone the repository
git clone https://github.com/yourusername/memory-master.git

# Navigate to the project
cd memory-master

# Open in browser
open index.html
```

### Or Use a Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Then visit http://localhost:8000
```

---

## 🎮 How to Play

1. **🎯 Start the Game**
   - Click on any card to flip it and reveal the image
   - Timer starts automatically on your first move

2. **🔍 Find Matches**
   - Click a second card to find its pair
   - If cards match, they stay revealed ✅
   - If they don't match, they flip back ❌

3. **🏆 Win the Game**
   - Match all pairs to complete the game
   - Try to finish with the fewest moves and fastest time!

4. **⚙️ Customize Your Experience**
   - Click the **⚙️ Settings** button to change difficulty or theme
   - Click the **🏆 Trophy** button to view high scores
   - Click the **🔊 Volume** button to toggle sound

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure and markup |
| **CSS3** | Styling, animations, and glassmorphism |
| **JavaScript (ES6+)** | Game logic and interactivity |
| **Web Audio API** | Dynamic sound generation |
| **localStorage** | Persistent data storage |
| **CSS Custom Properties** | Dynamic theming system |
| **Font Awesome** | Beautiful icons |
| **Google Fonts (Inter)** | Modern typography |

---

## 📁 Project Structure

```
memory-master/
├── index.html          # Main HTML file
├── style.css           # Complete styling with themes
├── app.js              # Game logic and features
├── images/             # Game card images
│   ├── blank.png
│   ├── white.png
│   ├── fries.png
│   ├── cheeseburger.png
│   ├── ice-cream.png
│   ├── pizza.png
│   ├── milkshake.png
│   └── hotdog.png
└── README.md           # This file
```

---

## 🎨 Themes

### 🌌 Cosmic Purple (Default)
Deep purple to blue gradient with vibrant purple accents

### 🌊 Ocean Blue
Calming deep blue to cyan gradient with bright cyan accents

### 🌅 Sunset Orange
Warm orange to pink gradient with coral orange accents

### 🌲 Forest Green
Natural dark green to teal gradient with emerald green accents

---

## 💾 Data Persistence

All user preferences and scores are automatically saved using **localStorage**:

- ✅ Selected theme
- ✅ Difficulty level
- ✅ Sound on/off preference
- ✅ High scores for all difficulty levels

Your settings persist across browser sessions!

---

## 🎯 Game Features Breakdown

### Sound Manager
- Programmatic sound generation (no external files)
- 5 distinct sound effects
- Mute/unmute with visual feedback
- Preference persistence

### Theme Manager
- 4 premium color schemes
- Instant theme switching
- CSS custom properties
- Smooth color transitions

### High Scores Manager
- Top 5 scores per difficulty
- Sorted by time, then moves
- Player name support
- Date tracking

### Difficulty System
- Dynamic grid sizing
- Adaptive card arrays
- Separate leaderboards
- Visual difficulty badge

---

## 🌟 Key Highlights

- 🚀 **Zero Dependencies** - Pure vanilla JavaScript
- 🎨 **Modern Design** - Glassmorphism and gradients
- 📱 **Responsive** - Works on all devices
- ♿ **Accessible** - Keyboard navigation support
- 🔊 **Audio** - No external sound files needed
- 💾 **Persistent** - All settings saved locally
- 🎮 **Replayable** - Multiple difficulties and themes

---

## 🎓 Learning Resources

This project demonstrates:

- ✅ **DOM Manipulation** - Dynamic element creation
- ✅ **Event Handling** - Click events and user interactions
- ✅ **CSS Animations** - Keyframes and transitions
- ✅ **Web Audio API** - Programmatic sound generation
- ✅ **localStorage API** - Data persistence
- ✅ **CSS Custom Properties** - Dynamic theming
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **ES6+ Features** - Classes, arrow functions, template literals

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFeature`)
5. 🎉 Open a Pull Request
