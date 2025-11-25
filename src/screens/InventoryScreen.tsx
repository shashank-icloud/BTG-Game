import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useGame } from '../context/GameContext';
import { Weapon, Rarity } from '../types/game.types';
import { theme } from '../theme';

interface InventoryScreenProps {
    navigation: any;
}

export const InventoryScreen: React.FC<InventoryScreenProps> = ({ navigation }) => {
    const { gameState, selectWeapon } = useGame();

    const getRarityColor = (rarity: Rarity) => {
        switch (rarity) {
            case Rarity.COMMON:
                return theme.colors.text.secondary;
            case Rarity.RARE:
                return theme.colors.neon.blue;
            case Rarity.EPIC:
                return theme.colors.neon.purple;
            case Rarity.LEGENDARY:
                return theme.colors.neon.orange;
            default:
                return theme.colors.text.primary;
        }
    };

    const getWeaponIcon = (type: string) => {
        switch (type) {
            case 'PLASMA_RIFLE':
                return '🔫';
            case 'LASER_SWORD':
                return '⚔️';
            case 'ION_CANNON':
                return '🚀';
            case 'PULSE_BLASTER':
                return '💥';
            case 'ENERGY_SHIELD':
                return '🛡️';
            default:
                return '🔧';
        }
    };

    const renderWeaponItem = ({ item }: { item: Weapon }) => {
        const isEquipped = gameState.selectedWeapon?.id === item.id;

        return (
            <TouchableOpacity onPress={() => selectWeapon(item)} activeOpacity={0.8}>
                <Card neonBorder={isEquipped} style={styles.weaponCard}>
                    <View style={styles.weaponHeader}>
                        <Text style={styles.weaponIcon}>{getWeaponIcon(item.type)}</Text>
                        <View style={styles.weaponInfo}>
                            <Text style={styles.weaponName}>{item.name}</Text>
                            <Text style={[styles.weaponRarity, { color: getRarityColor(item.rarity) }]}>
                                {item.rarity}
                            </Text>
                        </View>
                        {isEquipped && <Text style={styles.equippedBadge}>EQUIPPED</Text>}
                    </View>

                    <Text style={styles.weaponDescription}>{item.description}</Text>

                    <View style={styles.statsGrid}>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Damage</Text>
                            <Text style={styles.statValue}>{item.damage}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Range</Text>
                            <Text style={styles.statValue}>{item.range}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Fire Rate</Text>
                            <Text style={styles.statValue}>{item.fireRate}</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Ammo</Text>
                            <Text style={styles.statValue}>
                                {item.ammo}/{item.maxAmmo}
                            </Text>
                        </View>
                    </View>
                </Card>
            </TouchableOpacity>
        );
    };

    return (
        <LinearGradient
            colors={[theme.colors.background.primary, theme.colors.background.secondary] as [string, string]}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>WEAPON ARSENAL</Text>
                    <Text style={styles.subtitle}>Tap to equip weapons</Text>
                </View>

                <View style={styles.playerStats}>
                    <Card>
                        <View style={styles.playerStatsRow}>
                            <View style={styles.playerStatItem}>
                                <Text style={styles.playerStatLabel}>Points</Text>
                                <Text style={styles.playerStatValue}>{gameState.points}</Text>
                            </View>
                            <View style={styles.playerStatItem}>
                                <Text style={styles.playerStatLabel}>Minerals</Text>
                                <Text style={styles.playerStatValue}>{gameState.minerals}</Text>
                            </View>
                            <View style={styles.playerStatItem}>
                                <Text style={styles.playerStatLabel}>Rank</Text>
                                <Text style={styles.playerStatValue}>{gameState.rank.name}</Text>
                            </View>
                        </View>
                    </Card>
                </View>

                <FlatList
                    data={gameState.inventory}
                    renderItem={renderWeaponItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <Card>
                            <Text style={styles.emptyText}>No weapons in inventory</Text>
                        </Card>
                    }
                />

                <View style={styles.footer}>
                    <Button
                        title="Back to Home"
                        onPress={() => navigation.navigate('Home')}
                        variant="secondary"
                        size="medium"
                    />
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingVertical: theme.spacing.lg,
        paddingHorizontal: theme.spacing.lg,
    },
    title: {
        fontSize: theme.fonts.sizes.xxxl,
        fontWeight: theme.fonts.weights.heavy,
        color: theme.colors.neon.cyan,
        letterSpacing: 2,
        textShadowColor: theme.colors.neon.cyan,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    subtitle: {
        fontSize: theme.fonts.sizes.md,
        color: theme.colors.text.secondary,
        marginTop: theme.spacing.xs,
    },
    playerStats: {
        paddingHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.md,
    },
    playerStatsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    playerStatItem: {
        alignItems: 'center',
    },
    playerStatLabel: {
        fontSize: theme.fonts.sizes.sm,
        color: theme.colors.text.muted,
        marginBottom: theme.spacing.xs,
    },
    playerStatValue: {
        fontSize: theme.fonts.sizes.lg,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.neon.cyan,
    },
    listContent: {
        padding: theme.spacing.lg,
    },
    weaponCard: {
        marginBottom: theme.spacing.md,
    },
    weaponHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    weaponIcon: {
        fontSize: 40,
        marginRight: theme.spacing.md,
    },
    weaponInfo: {
        flex: 1,
    },
    weaponName: {
        fontSize: theme.fonts.sizes.lg,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.text.primary,
        marginBottom: theme.spacing.xs,
    },
    weaponRarity: {
        fontSize: theme.fonts.sizes.sm,
        fontWeight: theme.fonts.weights.semibold,
        letterSpacing: 1,
    },
    equippedBadge: {
        fontSize: theme.fonts.sizes.xs,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.neon.cyan,
        backgroundColor: theme.colors.background.tertiary,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.sm,
        letterSpacing: 1,
    },
    weaponDescription: {
        fontSize: theme.fonts.sizes.sm,
        color: theme.colors.text.secondary,
        marginBottom: theme.spacing.md,
        lineHeight: 18,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    statBox: {
        alignItems: 'center',
    },
    statLabel: {
        fontSize: theme.fonts.sizes.xs,
        color: theme.colors.text.muted,
        marginBottom: theme.spacing.xs,
        textTransform: 'uppercase',
    },
    statValue: {
        fontSize: theme.fonts.sizes.md,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.neon.purple,
    },
    emptyText: {
        fontSize: theme.fonts.sizes.md,
        color: theme.colors.text.secondary,
        textAlign: 'center',
    },
    footer: {
        padding: theme.spacing.lg,
    },
});
