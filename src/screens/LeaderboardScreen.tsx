import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useGame } from '../context/GameContext';
import { LeaderboardEntry, CharacterRole } from '../types/game.types';
import { theme } from '../theme';

interface LeaderboardScreenProps {
    navigation: any;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ navigation }) => {
    const { gameState, leaderboard } = useGame();

    const getRoleColor = (role: CharacterRole) => {
        switch (role) {
            case CharacterRole.WARRIOR:
                return theme.colors.roles.warrior;
            case CharacterRole.BUILDER:
                return theme.colors.roles.builder;
            case CharacterRole.ENERGISER:
                return theme.colors.roles.energiser;
            default:
                return theme.colors.text.primary;
        }
    };

    const getRoleIcon = (role: CharacterRole) => {
        switch (role) {
            case CharacterRole.WARRIOR:
                return '⚔️';
            case CharacterRole.BUILDER:
                return '🔧';
            case CharacterRole.ENERGISER:
                return '⚡';
            default:
                return '👤';
        }
    };

    const getMedalEmoji = (rank: number) => {
        switch (rank) {
            case 1:
                return '🥇';
            case 2:
                return '🥈';
            case 3:
                return '🥉';
            default:
                return `#${rank}`;
        }
    };

    const renderLeaderboardItem = ({ item }: { item: LeaderboardEntry }) => {
        const isCurrentPlayer = item.playerId === gameState.player.id;

        return (
            <View style={isCurrentPlayer ? styles.currentPlayerItem : undefined}>
                <Card neonBorder={isCurrentPlayer} style={styles.leaderboardItem}>
                    <View style={styles.itemRow}>
                        <View style={styles.rankSection}>
                            <Text style={styles.medalText}>{getMedalEmoji(item.rank)}</Text>
                        </View>

                        <View style={styles.playerInfo}>
                            <View style={styles.playerNameRow}>
                                <Text style={styles.roleIcon}>{getRoleIcon(item.role)}</Text>
                                <Text style={[styles.playerName, isCurrentPlayer && styles.currentPlayerName]}>
                                    {item.playerName}
                                    {isCurrentPlayer && ' (You)'}
                                </Text>
                            </View>
                            <Text style={[styles.roleText, { color: getRoleColor(item.role) }]}>
                                {item.role}
                            </Text>
                        </View>

                        <View style={styles.pointsSection}>
                            <Text style={styles.points}>{item.points.toLocaleString()}</Text>
                            <Text style={styles.pointsLabel}>points</Text>
                        </View>
                    </View>

                    <View style={styles.statsRow}>
                        {item.kills > 0 && (
                            <View style={styles.smallStat}>
                                <Text style={styles.smallStatValue}>{item.kills}</Text>
                                <Text style={styles.smallStatLabel}>Kills</Text>
                            </View>
                        )}
                        {item.buildingsCreated > 0 && (
                            <View style={styles.smallStat}>
                                <Text style={styles.smallStatValue}>{item.buildingsCreated}</Text>
                                <Text style={styles.smallStatLabel}>Built</Text>
                            </View>
                        )}
                        {item.energyProvided > 0 && (
                            <View style={styles.smallStat}>
                                <Text style={styles.smallStatValue}>{item.energyProvided}</Text>
                                <Text style={styles.smallStatLabel}>Energy</Text>
                            </View>
                        )}
                    </View>
                </Card>
            </View>
        );
    };

    return (
        <LinearGradient
            colors={[theme.colors.background.primary, theme.colors.background.secondary] as [string, string]}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>GLOBAL LEADERBOARD</Text>
                    <Text style={styles.subtitle}>Top Commanders of X5-Optus</Text>
                </View>

                <FlatList
                    data={leaderboard}
                    renderItem={renderLeaderboardItem}
                    keyExtractor={(item) => item.playerId}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <Card>
                            <Text style={styles.emptyText}>No commanders yet. Be the first!</Text>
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
        letterSpacing: 1,
    },
    listContent: {
        padding: theme.spacing.lg,
    },
    leaderboardItem: {
        marginBottom: theme.spacing.md,
    },
    currentPlayerItem: {
        backgroundColor: theme.colors.background.tertiary,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    rankSection: {
        width: 50,
        alignItems: 'center',
    },
    medalText: {
        fontSize: theme.fonts.sizes.xxl,
    },
    playerInfo: {
        flex: 1,
        marginLeft: theme.spacing.md,
    },
    playerNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    roleIcon: {
        fontSize: theme.fonts.sizes.lg,
        marginRight: theme.spacing.xs,
    },
    playerName: {
        fontSize: theme.fonts.sizes.lg,
        fontWeight: theme.fonts.weights.semibold,
        color: theme.colors.text.primary,
    },
    currentPlayerName: {
        color: theme.colors.neon.cyan,
    },
    roleText: {
        fontSize: theme.fonts.sizes.sm,
        fontWeight: theme.fonts.weights.medium,
        letterSpacing: 1,
    },
    pointsSection: {
        alignItems: 'flex-end',
    },
    points: {
        fontSize: theme.fonts.sizes.xxl,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.neon.cyan,
    },
    pointsLabel: {
        fontSize: theme.fonts.sizes.xs,
        color: theme.colors.text.muted,
        textTransform: 'uppercase',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: theme.spacing.sm,
        paddingTop: theme.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    smallStat: {
        alignItems: 'center',
    },
    smallStatValue: {
        fontSize: theme.fonts.sizes.md,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.neon.purple,
    },
    smallStatLabel: {
        fontSize: theme.fonts.sizes.xs,
        color: theme.colors.text.muted,
        marginTop: theme.spacing.xs,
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
