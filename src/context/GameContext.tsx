import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
    Character,
    CharacterRole,
    GameState,
    Weapon,
    Planet,
    LeaderboardEntry,
} from '../types/game.types';
import { getCurrentRank } from '../constants/ranks';
import { WEAPONS } from '../constants/weapons';

interface GameContextType {
    gameState: GameState;
    updateCharacter: (updates: Partial<Character>) => void;
    addWeapon: (weapon: Weapon) => void;
    selectWeapon: (weapon: Weapon | null) => void;
    addPoints: (points: number) => void;
    addMinerals: (minerals: number) => void;
    damagCore: (damage: number) => void;
    repairCore: (amount: number) => void;
    changePlanet: (planet: Planet) => void;
    resetGame: () => void;
    leaderboard: LeaderboardEntry[];
    updateLeaderboard: (entries: LeaderboardEntry[]) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const createDefaultCharacter = (): Character => ({
    id: '1',
    name: 'Player',
    role: CharacterRole.WARRIOR,
    level: 1,
    experience: 0,
    health: 100,
    maxHealth: 100,
    energy: 100,
    maxEnergy: 100,
    stats: {
        attack: 10,
        defense: 5,
        criticalChance: 0.1,
    },
    appearance: {
        skinColor: '#FFD6A5',
        armorColor: '#FF3366',
        glowColor: '#00F3FF',
    },
});

const createDefaultGameState = (): GameState => ({
    player: createDefaultCharacter(),
    inventory: [WEAPONS[0]],
    selectedWeapon: WEAPONS[0],
    coreHealth: 1000,
    maxCoreHealth: 1000,
    minerals: 0,
    points: 0,
    rank: getCurrentRank(0),
    currentPlanet: Planet.EARTH,
});

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [gameState, setGameState] = useState<GameState>(createDefaultGameState());
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([
        {
            playerId: '1',
            playerName: 'Player',
            points: 0,
            rank: 1,
            role: CharacterRole.WARRIOR,
            kills: 0,
            buildingsCreated: 0,
            energyProvided: 0,
        },
    ]);

    const updateCharacter = (updates: Partial<Character>) => {
        setGameState(prev => ({
            ...prev,
            player: {
                ...prev.player,
                ...updates,
            },
        }));
    };

    const addWeapon = (weapon: Weapon) => {
        setGameState(prev => ({
            ...prev,
            inventory: [...prev.inventory, weapon],
        }));
    };

    const selectWeapon = (weapon: Weapon | null) => {
        setGameState(prev => ({
            ...prev,
            selectedWeapon: weapon,
        }));
    };

    const addPoints = (points: number) => {
        setGameState(prev => {
            const newPoints = prev.points + points;
            return {
                ...prev,
                points: newPoints,
                rank: getCurrentRank(newPoints),
            };
        });
    };

    const addMinerals = (minerals: number) => {
        setGameState(prev => ({
            ...prev,
            minerals: prev.minerals + minerals,
        }));
    };

    const damagCore = (damage: number) => {
        setGameState(prev => ({
            ...prev,
            coreHealth: Math.max(0, prev.coreHealth - damage),
        }));
    };

    const repairCore = (amount: number) => {
        setGameState(prev => ({
            ...prev,
            coreHealth: Math.min(prev.maxCoreHealth, prev.coreHealth + amount),
        }));
    };

    const changePlanet = (planet: Planet) => {
        setGameState(prev => ({
            ...prev,
            currentPlanet: planet,
        }));
    };

    const resetGame = () => {
        setGameState(createDefaultGameState());
    };

    const updateLeaderboard = (entries: LeaderboardEntry[]) => {
        setLeaderboard(entries.sort((a, b) => b.points - a.points));
    };

    return (
        <GameContext.Provider
            value={{
                gameState,
                updateCharacter,
                addWeapon,
                selectWeapon,
                addPoints,
                addMinerals,
                damagCore,
                repairCore,
                changePlanet,
                resetGame,
                leaderboard,
                updateLeaderboard,
            }}
        >
            {children}
        </GameContext.Provider>
    );
};

export const useGame = (): GameContextType => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};
