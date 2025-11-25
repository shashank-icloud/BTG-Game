export enum CharacterRole {
    WARRIOR = 'WARRIOR',
    BUILDER = 'BUILDER',
    ENERGISER = 'ENERGISER',
}

export interface Character {
    id: string;
    name: string;
    role: CharacterRole;
    level: number;
    experience: number;
    health: number;
    maxHealth: number;
    energy: number;
    maxEnergy: number;
    stats: CharacterStats;
    appearance: CharacterAppearance;
}

export interface CharacterStats {
    // Warrior stats
    attack?: number;
    defense?: number;
    criticalChance?: number;

    // Builder stats
    buildSpeed?: number;
    repairEfficiency?: number;
    resourceGathering?: number;

    // Energiser stats
    energyGeneration?: number;
    energyCapacity?: number;
    energyTransferRate?: number;
}

export interface CharacterAppearance {
    skinColor: string;
    armorColor: string;
    glowColor: string;
}

export interface Weapon {
    id: string;
    name: string;
    type: WeaponType;
    damage: number;
    range: number;
    fireRate: number;
    ammo: number;
    maxAmmo: number;
    rarity: Rarity;
    description: string;
}

export enum WeaponType {
    PLASMA_RIFLE = 'PLASMA_RIFLE',
    LASER_SWORD = 'LASER_SWORD',
    ION_CANNON = 'ION_CANNON',
    PULSE_BLASTER = 'PULSE_BLASTER',
    ENERGY_SHIELD = 'ENERGY_SHIELD',
}

export enum Rarity {
    COMMON = 'COMMON',
    RARE = 'RARE',
    EPIC = 'EPIC',
    LEGENDARY = 'LEGENDARY',
}

export interface GameState {
    player: Character;
    inventory: Weapon[];
    selectedWeapon: Weapon | null;
    coreHealth: number;
    maxCoreHealth: number;
    minerals: number;
    points: number;
    rank: PlayerRank;
    currentPlanet: Planet;
}

export interface PlayerRank {
    name: string;
    level: number;
    requiredPoints: number;
}

export enum Planet {
    EARTH = 'EARTH',
    X5_OPTUS = 'X5_OPTUS',
    TRANSIT = 'TRANSIT',
}

export interface Enemy {
    id: string;
    name: string;
    type: EnemyType;
    health: number;
    maxHealth: number;
    damage: number;
    position: { x: number; y: number };
}

export enum EnemyType {
    ALIEN_SCOUT = 'ALIEN_SCOUT',
    ALIEN_WARRIOR = 'ALIEN_WARRIOR',
    ALIEN_BOSS = 'ALIEN_BOSS',
    METEOROID_SMALL = 'METEOROID_SMALL',
    METEOROID_LARGE = 'METEOROID_LARGE',
}

export interface LeaderboardEntry {
    playerId: string;
    playerName: string;
    points: number;
    rank: number;
    role: CharacterRole;
    kills: number;
    buildingsCreated: number;
    energyProvided: number;
}
