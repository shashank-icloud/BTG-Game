import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { CharacterSelectionScreen } from '../screens/CharacterSelectionScreen';
import { GameplayScreen } from '../screens/GameplayScreen';
import { LeaderboardScreen } from '../screens/LeaderboardScreen';
import { InventoryScreen } from '../screens/InventoryScreen';
import LoginScreen from '../screens/LoginScreen';
import { theme } from '../theme';

export type RootStackParamList = {
    Login: undefined;
    Home: undefined;
    CharacterSelection: undefined;
    Gameplay: undefined;
    Leaderboard: undefined;
    Inventory: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: theme.colors.background.primary,
                        borderBottomColor: theme.colors.neon.cyan,
                        borderBottomWidth: 1,
                    },
                    headerTintColor: theme.colors.neon.cyan,
                    headerTitleStyle: {
                        fontWeight: theme.fonts.weights.bold,
                        fontSize: theme.fonts.sizes.lg,
                        letterSpacing: 2,
                    },
                    headerBackTitle: 'Back',
                    cardStyle: {
                        backgroundColor: theme.colors.background.primary,
                    },
                }}
            >
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="CharacterSelection"
                    component={CharacterSelectionScreen}
                    options={{ title: 'SELECT ROLE' }}
                />
                <Stack.Screen
                    name="Gameplay"
                    component={GameplayScreen}
                    options={{ title: 'MISSION', headerLeft: () => null }}
                />
                <Stack.Screen
                    name="Leaderboard"
                    component={LeaderboardScreen}
                    options={{ title: 'LEADERBOARD' }}
                />
                <Stack.Screen
                    name="Inventory"
                    component={InventoryScreen}
                    options={{ title: 'INVENTORY' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
