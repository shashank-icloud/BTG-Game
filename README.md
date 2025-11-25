# Beyond The Galaxy (BTG) - Mobile Game

A sci-fi mobile game built with React Native and Expo for iOS and Android.

## 🎮 Game Concept

**Beyond The Galaxy** is a sci-fi themed mobile game where players defend humanity's last hope - Planet X5-Optus. Earth is under attack by meteoroids, forcing humanity to relocate to a new planet filled with alien enemies.

### Story
🌍 Earth is being attacked by devastating meteoroids
🚀 Humanity must migrate to Planet X5-Optus for survival
👽 The new planet is hostile with alien enemies
⚡ Players must protect the spacecraft's core while fighting aliens and gathering resources

## 🎯 Game Features

### Three Unique Roles

1. **⚔️ WARRIOR**
   - Fight alien enemies and protect the team
   - Superior firepower and defensive capabilities
   - Access to advanced weapons arsenal
   - Stats: Attack, Defense, Critical Chance

2. **🔧 BUILDER**
   - Build shelters and maintain structures
   - Repair the spacecraft core
   - Gather essential minerals from X5-Optus
   - Stats: Build Speed, Repair Efficiency, Resource Gathering

3. **⚡ ENERGISER**
   - Generate and distribute energy
   - Power teammates and core systems
   - Maintain the core orbit
   - Stats: Energy Generation, Energy Capacity, Energy Transfer Rate

### Core Gameplay Systems

- **Ranking System**: Progress through 10 ranks from Cadet to Legend
- **Leaderboard**: Compete with other players globally
- **Weapons System**: Multiple weapon types (Warriors only)
  - Plasma Rifles
  - Laser Swords
  - Ion Cannons
  - Pulse Blasters
  - Energy Shields
- **Resource Management**: Collect minerals and manage energy
- **Core Protection**: Keep the spacecraft core healthy
- **Points & Progression**: Earn points to rank up

## 🎨 Design

- **Theme**: Dark sci-fi with neon accents
- **Color Palette**: 
  - Primary: Deep space blacks (#0a0e1a, #141824)
  - Accents: Neon cyan, purple, pink
  - Role Colors: Red (Warrior), Teal (Builder), Orange (Energiser)
- **UI/UX**: Modern, clean, with glowing effects and gradients

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd BTG-Game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your platform:
```bash
# For iOS
npm run ios

# For Android
npm run android

# For web
npm run web
```

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web (limited functionality)

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Stack Navigator)
- **State Management**: React Context API
- **UI Components**: Custom components with Expo Linear Gradient
- **Storage**: AsyncStorage (for persistence - can be added)

## 📁 Project Structure

```
BTG-Game/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── CharacterCard.tsx
│   │   └── ProgressBar.tsx
│   ├── constants/         # Game constants
│   │   ├── ranks.ts
│   │   └── weapons.ts
│   ├── context/           # Global state management
│   │   └── GameContext.tsx
│   ├── navigation/        # App navigation
│   │   └── AppNavigator.tsx
│   ├── screens/           # Game screens
│   │   ├── HomeScreen.tsx
│   │   ├── CharacterSelectionScreen.tsx
│   │   ├── GameplayScreen.tsx
│   │   ├── LeaderboardScreen.tsx
│   │   └── InventoryScreen.tsx
│   ├── theme/             # Theme configuration
│   │   ├── colors.ts
│   │   ├── fonts.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   └── types/             # TypeScript types
│       └── game.types.ts
├── App.tsx                # Main app entry
├── app.json              # Expo configuration
├── package.json
└── tsconfig.json
```

## 🎮 How to Play

1. **Launch the Game**: Start from the home screen
2. **Select Your Role**: Choose between Warrior, Builder, or Energiser
3. **Start Your Mission**: Perform role-specific actions to earn points
4. **Manage Resources**: Keep track of health, energy, minerals, and core integrity
5. **Rank Up**: Earn points to progress through ranks
6. **Compete**: Check the leaderboard to see how you compare with others
7. **Upgrade**: Collect and equip weapons (Warriors)

## 🔮 Future Enhancements

- [ ] Multiplayer support
- [ ] More weapon types and upgrades
- [ ] Additional planets to explore
- [ ] Boss battles
- [ ] Achievements system
- [ ] Sound effects and background music
- [ ] Particle effects for combat
- [ ] Save game persistence
- [ ] In-app purchases for cosmetics
- [ ] Daily challenges and rewards

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🎯 Game Balance Notes

- Warriors excel at combat but need energy support
- Builders are essential for core survival and resource gathering
- Energisers enable team synergy by powering systems
- All roles are balanced and equally important for success

---

**Built with ❤️ for sci-fi gaming enthusiasts**
