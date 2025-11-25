# Quick Start Guide - Beyond The Galaxy

## 🚀 Get Up and Running in 5 Minutes

### Step 1: Start the Development Server
```bash
npm start
```

This will:
- Start the Metro bundler
- Open Expo DevTools in your browser
- Display a QR code for mobile testing

### Step 2: Choose Your Platform

#### Option A: iOS Simulator (Mac Only)
```bash
npm run ios
```
- Requires Xcode installed
- Automatically opens iOS Simulator
- Best for development on Mac

#### Option B: Android Emulator
```bash
npm run android
```
- Requires Android Studio installed
- Opens Android Virtual Device
- Works on Mac, Windows, Linux

#### Option C: Physical Device
1. Install **Expo Go** from App Store or Play Store
2. Scan the QR code from the terminal
3. App opens instantly on your device
4. Changes update automatically

#### Option D: Web Browser
```bash
npm run web
```
- Opens in default browser
- Limited functionality (no native features)
- Good for UI/UX testing

## 🎮 Playing the Game

### First Launch
1. You'll see the **Home Screen** with the game story
2. Tap **"Start Mission"** to begin

### Select Your Role
Choose one of three roles:
- **⚔️ WARRIOR**: Combat specialist
- **🔧 BUILDER**: Repair and resource expert  
- **⚡ ENERGISER**: Power generation specialist

### Gameplay
1. Perform role-specific actions to earn points
2. Monitor your health and energy bars
3. Keep the spacecraft core healthy
4. Rank up from Cadet to Legend
5. Check the leaderboard to compete

## 📱 Testing on Mobile Devices

### iOS (Physical Device)
1. Download **Expo Go** from App Store
2. Run `npm start` in terminal
3. Open Camera app
4. Scan QR code
5. Tap notification to open in Expo Go

### Android (Physical Device)
1. Download **Expo Go** from Play Store
2. Run `npm start` in terminal
3. Open Expo Go app
4. Scan QR code with built-in scanner
5. App loads automatically

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 19000
lsof -ti:19000 | xargs kill -9

# Start with different port
npm start -- --port 19001
```

### Cache Issues
```bash
# Clear Metro bundler cache
npm start -- --clear

# Or manually delete cache
rm -rf node_modules/.cache
```

### Dependencies Not Working
```bash
# Reinstall all dependencies
rm -rf node_modules
npm install

# For specific Expo packages
npx expo install --check
```

### Simulator/Emulator Won't Open
**iOS:**
```bash
# Open simulator manually
open -a Simulator

# Then press 'i' in terminal
```

**Android:**
```bash
# List available emulators
emulator -list-avds

# Start specific emulator
emulator -avd <emulator_name>
```

## 🎨 Customization Quick Tips

### Change Theme Colors
Edit `src/theme/colors.ts`:
```typescript
export const colors = {
  background: {
    primary: '#YOUR_COLOR', // Change main background
  },
  neon: {
    cyan: '#YOUR_CYAN',     // Change accent color
  },
};
```

### Add New Weapons
Edit `src/constants/weapons.ts`:
```typescript
{
  id: 'my_weapon',
  name: 'My Custom Weapon',
  type: WeaponType.PLASMA_RIFLE,
  damage: 100,
  // ... other properties
}
```

### Modify Starting Stats
Edit `src/context/GameContext.tsx`:
```typescript
const createDefaultGameState = (): GameState => ({
  // ... modify initial values
  points: 1000,  // Start with 1000 points
  minerals: 500, // Start with 500 minerals
});
```

## 📊 Game Mechanics Summary

### Earning Points
- **Warrior**: Combat actions (+2 per damage)
- **Builder**: Repair/build (+15 per action)
- **Energiser**: Generate energy (+10 per cycle)

### Ranking Up
| Rank | Points Required |
|------|----------------|
| Cadet | 0 |
| Ensign | 100 |
| Lieutenant | 250 |
| Commander | 500 |
| Captain | 1,000 |
| Major | 2,000 |
| Colonel | 4,000 |
| General | 8,000 |
| Marshal | 15,000 |
| Legend | 30,000 |

### Core Health
- Starts at: 1000/1000
- Critical: Below 300
- Damage: Meteoroids and aliens
- Repair: Builder actions

## 🎯 Development Tips

### Hot Reload
- **Enabled by default**
- Save any file → App updates automatically
- Shake device to access Dev Menu

### Dev Menu Options
- **Reload**: Refresh the app
- **Debug**: Open Chrome DevTools
- **Performance Monitor**: Show FPS
- **Toggle Inspector**: Inspect elements

### Logging
```typescript
console.log('Debug info');
console.warn('Warning');
console.error('Error');
```
Check logs in terminal or browser console

## 🌟 Features Overview

### Completed Features ✅
- Dark sci-fi UI with neon effects
- Three playable character roles
- Navigation between screens
- Points and ranking system
- Leaderboard functionality
- Weapon inventory system
- Core health management
- Resource gathering
- Progress bars and stats
- Role-specific actions

### Coming Soon 🔜
- Persistent game saves
- Sound effects
- Animations and particles
- Tutorial mode
- More weapons
- Additional enemies
- Achievements

## 📖 Additional Resources

### Documentation Files
- `README.md` - Complete project overview
- `GAME_DESIGN.md` - Detailed game design
- `DEVELOPMENT.md` - Full development guide

### Key Commands
```bash
npm start          # Start dev server
npm run ios        # Run on iOS
npm run android    # Run on Android
npm run web        # Run in browser
npm test           # Run tests (if configured)
```

## 🆘 Need Help?

### Check These First
1. Is the dev server running? (`npm start`)
2. Are all dependencies installed? (`npm install`)
3. Is Expo Go up to date?
4. Did you clear the cache? (`npm start -- --clear`)

### Still Stuck?
- Check the `DEVELOPMENT.md` file for detailed troubleshooting
- Review Expo documentation: https://docs.expo.dev
- Check React Native docs: https://reactnative.dev

---

**Ready to explore the galaxy? Run `npm start` and let's go! 🚀**
