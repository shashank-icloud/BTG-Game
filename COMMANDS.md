# Useful Commands - Beyond The Galaxy

## Development Commands

### Start Development Server
```bash
npm start                 # Start Expo dev server
npm start -- --clear      # Start with cleared cache
npm start -- --port 19001 # Start on different port
```

### Platform-Specific Launch
```bash
npm run ios              # Launch iOS simulator
npm run android          # Launch Android emulator  
npm run web              # Launch in web browser
```

### Development Tools
```bash
# In Expo DevTools (browser)
- Press 'i' to open iOS simulator
- Press 'a' to open Android emulator
- Press 'w' to open in web browser
- Press 'r' to reload app
- Press 'd' to toggle developer menu
```

### On Device (Press in terminal)
- Shake device → Open developer menu
- **iOS**: Cmd+D in simulator
- **Android**: Cmd+M in emulator

## Package Management

### Install Dependencies
```bash
npm install              # Install all dependencies
npm install <package>    # Install specific package
npx expo install <pkg>   # Install Expo-compatible package
```

### Update Dependencies
```bash
npm update               # Update all packages
npx expo install --check # Check Expo package compatibility
npx expo upgrade         # Upgrade Expo SDK version
```

### Clean Install
```bash
rm -rf node_modules package-lock.json
npm install
```

## Debugging

### Clear Cache
```bash
npm start -- --clear                    # Clear Metro cache
rm -rf node_modules/.cache             # Delete cache folder
watchman watch-del-all                 # Clear watchman (if installed)
```

### Reset Everything
```bash
# Nuclear option - full reset
rm -rf node_modules
rm package-lock.json
npm cache clean --force
npm install
npm start -- --clear
```

### View Logs
```bash
# iOS logs
npx react-native log-ios

# Android logs  
npx react-native log-android
adb logcat
```

## Building

### Development Builds
```bash
# Using EAS Build (recommended)
npm install -g eas-cli
eas build:configure
eas build --platform ios
eas build --platform android
eas build --platform all
```

### Production Builds
```bash
# iOS
eas build --platform ios --profile production

# Android
eas build --platform android --profile production
```

### Local Builds (Legacy)
```bash
expo build:ios
expo build:android
```

## Testing

### Run Tests (if configured)
```bash
npm test                 # Run all tests
npm test -- --watch     # Watch mode
npm test -- --coverage  # With coverage
```

### Type Checking
```bash
npx tsc --noEmit        # Check TypeScript types
```

### Linting (if configured)
```bash
npm run lint            # Run ESLint
npm run lint -- --fix   # Auto-fix issues
```

## Git Commands

### Basic Workflow
```bash
git status              # Check changes
git add .               # Stage all changes
git commit -m "message" # Commit changes
git push                # Push to remote
```

### Branching
```bash
git checkout -b feature/new-feature  # Create new branch
git checkout main                    # Switch to main
git merge feature/new-feature        # Merge branch
git branch -d feature/new-feature    # Delete branch
```

### Undo Changes
```bash
git reset --hard HEAD   # Discard all local changes
git clean -fd           # Remove untracked files
git checkout .          # Discard changes in tracked files
```

## Project Management

### View Dependencies
```bash
npm list                # Show all dependencies
npm list --depth=0      # Show top-level only
npm outdated            # Check for updates
```

### Project Info
```bash
npm run                 # List all scripts
npm view expo version   # Check Expo version
node --version          # Check Node version
npm --version           # Check npm version
```

### File Structure
```bash
tree -I 'node_modules'  # View project structure (if tree installed)
find src -name "*.tsx"  # Find all TSX files
```

## Performance

### Bundle Analysis
```bash
# Analyze bundle size
npx expo-cli export --dump-sourcemap
npx source-map-explorer bundle.js bundle.js.map
```

### Performance Monitoring
```bash
# Enable performance monitor in app
# Then shake device → "Show Perf Monitor"
```

## Publishing

### Expo Publish
```bash
expo publish            # Publish to Expo
expo publish --release-channel production
```

### EAS Submit (App Stores)
```bash
eas submit --platform ios       # Submit to App Store
eas submit --platform android   # Submit to Play Store
```

## Environment Management

### Clear Metro Cache
```bash
npm start -- --reset-cache
```

### Environment Variables
```bash
# Create .env file (if using expo-constants)
API_URL=https://api.example.com
```

## Useful Shortcuts

### In Expo DevTools
- `i` - Open iOS simulator
- `a` - Open Android emulator
- `w` - Open web browser
- `r` - Reload app
- `d` - Toggle developer menu
- `shift + d` - Toggle element inspector

### In Developer Menu (On Device)
- Reload - Refresh the app
- Debug - Open debugger
- Show Perf Monitor - Display FPS
- Toggle Inspector - Inspect elements
- Settings - Developer settings

## Common Issues & Fixes

### "Metro bundler is not running"
```bash
killall -9 node
npm start
```

### "Port 19000 already in use"
```bash
lsof -ti:19000 | xargs kill -9
npm start
```

### "Unable to resolve module"
```bash
npm install
npm start -- --clear
```

### "Simulator not found"
```bash
# iOS
open -a Simulator
xcrun simctl list

# Android
emulator -list-avds
emulator -avd <name>
```

### "Build failed"
```bash
rm -rf node_modules
rm -rf ios/build android/build
npm install
npm start -- --clear
```

## Quick Reference

### File Locations
- **Game Logic**: `src/context/GameContext.tsx`
- **Screens**: `src/screens/`
- **Components**: `src/components/`
- **Theme**: `src/theme/`
- **Types**: `src/types/game.types.ts`
- **Config**: `app.json`, `package.json`

### Important Files
- `App.tsx` - Main entry point
- `app.json` - Expo configuration
- `package.json` - Dependencies & scripts
- `tsconfig.json` - TypeScript config

### Key Packages
- `expo` - Core Expo framework
- `react-native` - React Native core
- `@react-navigation/*` - Navigation
- `expo-linear-gradient` - Gradients
- `@react-native-async-storage/async-storage` - Storage

## Development Workflow

### Typical Session
1. `npm start` - Start dev server
2. Test on simulator/device
3. Make code changes
4. App reloads automatically
5. Test changes
6. Commit & push

### Before Committing
```bash
npx tsc --noEmit        # Check types
npm run lint            # Check linting (if configured)
git status              # Review changes
git add .
git commit -m "description"
git push
```

---

**Pro Tip**: Bookmark this file for quick command reference!

**Save Time**: Create aliases in your `.zshrc` or `.bashrc`:
```bash
alias btg-start="cd ~/BTG-Game && npm start"
alias btg-ios="cd ~/BTG-Game && npm run ios"
alias btg-android="cd ~/BTG-Game && npm run android"
```
