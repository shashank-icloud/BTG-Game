import { PlayerRank } from '../types/game.types';

export const PLAYER_RANKS: PlayerRank[] = [
    { name: 'Cadet', level: 1, requiredPoints: 0 },
    { name: 'Ensign', level: 2, requiredPoints: 100 },
    { name: 'Lieutenant', level: 3, requiredPoints: 250 },
    { name: 'Commander', level: 4, requiredPoints: 500 },
    { name: 'Captain', level: 5, requiredPoints: 1000 },
    { name: 'Major', level: 6, requiredPoints: 2000 },
    { name: 'Colonel', level: 7, requiredPoints: 4000 },
    { name: 'General', level: 8, requiredPoints: 8000 },
    { name: 'Marshal', level: 9, requiredPoints: 15000 },
    { name: 'Legend', level: 10, requiredPoints: 30000 },
];

export const getCurrentRank = (points: number): PlayerRank => {
    for (let i = PLAYER_RANKS.length - 1; i >= 0; i--) {
        if (points >= PLAYER_RANKS[i].requiredPoints) {
            return PLAYER_RANKS[i];
        }
    }
    return PLAYER_RANKS[0];
};

export const getNextRank = (currentRank: PlayerRank): PlayerRank | null => {
    const currentIndex = PLAYER_RANKS.findIndex(r => r.level === currentRank.level);
    if (currentIndex < PLAYER_RANKS.length - 1) {
        return PLAYER_RANKS[currentIndex + 1];
    }
    return null;
};
