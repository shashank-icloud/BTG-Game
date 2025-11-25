# Development Guide - Beyond The Galaxy

## Getting Started with Development

### Prerequisites
- Node.js 16+ and npm
- Expo CLI
- VS Code (recommended) or your preferred IDE
- iOS Simulator (Mac) or Android Emulator

### Initial Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd BTG-Game

# Install dependencies
npm install

# Start development server
npm start

# Run on specific platforms
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

## Project Architecture

### Tech Stack
- **React Native**: Core framework
- **Expo**: Development platform
- **TypeScript**: Type safety
- **React Navigation**: Routing
- **Context API**: State management
- **Expo Linear Gradient**: Visual effects

### Folder Structure Explanation

```
src/
├── components/           # Reusable UI components
│   ├── Button.tsx       # Gradient action buttons
│   ├── Card.tsx         # Container component
│   ├── CharacterCard.tsx # Role selection cards
│   └── ProgressBar.tsx  # Health/energy bars
│
├── constants/           # Game data and configurations
│   ├── ranks.ts         # Player ranking system
│   └── weapons.ts       # Weapon definitions
│
├── context/             # Global state management
│   └── GameContext.tsx  # Main game state provider
│
├── navigation/          # App routing
│   └── AppNavigator.tsx # Stack navigation config
│
├── screens/             # Main app screens
│   ├── HomeScreen.tsx
│   ├── CharacterSelectionScreen.tsx
│   ├── GameplayScreen.tsx
│   ├── LeaderboardScreen.tsx
│   └── InventoryScreen.tsx
│
├── theme/               # Design system
│   ├── colors.ts        # Color palette
│   ├── fonts.ts         # Typography
│   ├── spacing.ts       # Layout spacing
│   └── index.ts         # Theme exports
│
└── types/               # TypeScript definitions
    └── game.types.ts    # All game-related types
```

## Key Components

### Game Context
The `GameContext` manages all game state:
- Player character data
- Inventory and weapons
- Points and ranking
- Core health
- Minerals and resources

### Navigation
Stack-based navigation with these screens:
1. Home (landing page)
2. Character Selection (role choice)
3. Gameplay (main game loop)
4. Leaderboard (player rankings)
5. Inventory (weapon management)

### Theme System
Centralized styling with:
- Dark space colors
- Neon accent colors
- Role-specific colors
- Consistent spacing
- Typography scale

## Adding New Features

### Adding a New Weapon

1. Define in `src/constants/weapons.ts`:
```typescript
{
  id: 'new_weapon_1',
  name: 'New Weapon Name',
  type: WeaponType.NEW_TYPE,
  damage: 50,
  range: 100,
  fireRate: 3,
  ammo: 30,
  maxAmmo: 30,
  rarity: Rarity.RARE,
  description: 'Weapon description',
}
```

2. Add weapon type to `src/types/game.types.ts`:
```typescript
export enum WeaponType {
  // ... existing types
  NEW_TYPE = 'NEW_TYPE',
}
```

3. Update weapon icon in `InventoryScreen.tsx`

### Adding a New Enemy Type

1. Define in `src/types/game.types.ts`:
```typescript
export enum EnemyType {
  // ... existing types
  NEW_ENEMY = 'NEW_ENEMY',
}
```

2. Create enemy spawn logic in `GameplayScreen.tsx`
3. Add combat mechanics for the new enemy

### Adding a New Screen

1. Create screen file in `src/screens/`:
```typescript
import React from 'react';
import { View, Text } from 'react-native';

export const NewScreen = ({ navigation }) => {
  return (
    <View>
      <Text>New Screen</Text>
    </View>
  );
};
```

2. Add to navigation in `src/navigation/AppNavigator.tsx`:
```typescript
<Stack.Screen
  name="NewScreen"
  component={NewScreen}
  options={{ title: 'SCREEN TITLE' }}
/>
```

3. Add type to `RootStackParamList`

## Customizing the Theme

### Colors
Edit `src/theme/colors.ts` to change the color palette:
```typescript
export const colors = {
  background: {
    primary: '#YOUR_COLOR',
    // ...
  },
  // ...
};
```

### Typography
Modify `src/theme/fonts.ts` for font changes:
```typescript
export const fonts = {
  sizes: {
    xs: 10,
    // ... add or modify sizes
  },
};
```

## Game State Management

### Using Game Context

```typescript
import { useGame } from '../context/GameContext';

const MyComponent = () => {
  const {
    gameState,      // Current game state
    addPoints,      // Add points
    addMinerals,    // Add minerals
    updateCharacter // Update character
  } = useGame();

  // Use state and functions
};
```

### Available Context Methods
- `updateCharacter(updates)`: Update character properties
- `addWeapon(weapon)`: Add weapon to inventory
- `selectWeapon(weapon)`: Equip a weapon
- `addPoints(points)`: Increase player points
- `addMinerals(minerals)`: Add minerals
- `damageCore(damage)`: Damage spacecraft core
- `repairCore(amount)`: Repair spacecraft core
- `changePlanet(planet)`: Change current location
- `resetGame()`: Reset game state
- `updateLeaderboard(entries)`: Update leaderboard

## Testing

### Running on Physical Device

**iOS:**
1. Install Expo Go from App Store
2. Run `npm start`
3. Scan QR code with camera

**Android:**
1. Install Expo Go from Play Store
2. Run `npm start`
3. Scan QR code with Expo Go app

### Debugging

Enable React Native Debugger:
- Shake device or press `Cmd+D` (iOS) / `Cmd+M` (Android)
- Select "Debug JS Remotely"

Use Chrome DevTools:
- Open http://localhost:19000/debugger-ui

## Building for Production

### Create Production Build

**iOS:**
```bash
expo build:ios
```

**Android:**
```bash
expo build:android
```

### Using EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## Performance Optimization

### Best Practices
1. Use `React.memo()` for components that don't change often
2. Optimize FlatList with `getItemLayout`
3. Use `useMemo` and `useCallback` hooks
4. Avoid anonymous functions in render
5. Optimize images (use proper sizes)

### Monitoring Performance
```typescript
// Add performance monitoring
import { PerformanceObserver } from 'react-native-performance';

const observer = new PerformanceObserver((list) => {
  console.log(list.getEntries());
});

observer.observe({ entryTypes: ['measure'] });
```

## Common Issues & Solutions

### Issue: App won't start
**Solution**: Clear cache
```bash
npm start -- --clear
```

### Issue: Navigation errors
**Solution**: Ensure all screens are properly imported and types match

### Issue: Gradient not showing
**Solution**: Check that expo-linear-gradient is installed
```bash
npx expo install expo-linear-gradient
```

### Issue: TypeScript errors
**Solution**: Ensure types are properly defined and imported

## Contributing

### Code Style
- Use TypeScript for all new files
- Follow existing naming conventions
- Add comments for complex logic
- Use functional components with hooks
- Keep components small and focused

### Git Workflow
1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request
5. Wait for review

### Commit Messages
- Use present tense ("Add feature" not "Added feature")
- Be descriptive but concise
- Reference issues when applicable

## Resources

### Documentation
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript](https://www.typescriptlang.org/)

### Community
- [Expo Discord](https://chat.expo.dev/)
- [React Native Community](https://reactnative.dev/community/overview)

## Next Steps

### Immediate Improvements
1. Add persistent storage (AsyncStorage)
2. Implement sound effects
3. Add animations
4. Create tutorial mode
5. Add haptic feedback

### Feature Roadmap
- Week 1-2: Polish UI/UX, add animations
- Week 3-4: Implement persistence and sound
- Week 5-6: Add more weapons and enemies
- Week 7-8: Multiplayer prototype
- Week 9-10: Beta testing and refinement

---

Happy Coding! 🚀
