import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Button } from '../components/Button';
import { useGame } from '../context/GameContext';
import { CharacterRole, EnemyType } from '../types/game.types';
import { theme } from '../theme';

interface GameplayScreenProps {
    navigation: any;
}

export const GameplayScreen: React.FC<GameplayScreenProps> = ({ navigation }) => {
    const { gameState, addPoints, addMinerals, damagCore, repairCore, updateCharacter } = useGame();
    const [enemiesKilled, setEnemiesKilled] = useState(0);
    const [buildingsCreated, setBuildingsCreated] = useState(0);
    const [energyProvided, setEnergyProvided] = useState(0);

    const handleWarriorAction = () => {
        // Simulate combat
        const damage = gameState.player.stats.attack || 10;
        const points = Math.floor(damage * 2);

        addPoints(points);
        setEnemiesKilled(prev => prev + 1);

        updateCharacter({
            health: Math.max(0, gameState.player.health - 5),
        });
    };

    const handleBuilderAction = () => {
        // Simulate building/repairing
        const repairAmount = gameState.player.stats.repairEfficiency || 10;
        const mineralsGathered = gameState.player.stats.resourceGathering || 5;

        repairCore(repairAmount);
        addMinerals(mineralsGathered);
        addPoints(15);
        setBuildingsCreated(prev => prev + 1);
    };

    const handleEnergiserAction = () => {
        // Simulate energy generation
        const energyGen = gameState.player.stats.energyGeneration || 20;

        updateCharacter({
            energy: Math.min(gameState.player.maxEnergy, gameState.player.energy + energyGen),
        });
        addPoints(10);
        setEnergyProvided(prev => prev + energyGen);
    };

    const handleAlienAttack = () => {
        damagCore(10);
    };

    const getRoleAction = () => {
        switch (gameState.player.role) {
            case CharacterRole.WARRIOR:
                return {
                    title: 'Attack Alien',
                    action: handleWarriorAction,
                    icon: '⚔️',
                    description: 'Engage enemy forces',
                };
            case CharacterRole.BUILDER:
                return {
                    title: 'Build & Repair',
                    action: handleBuilderAction,
                    icon: '🔧',
                    description: 'Fix core and gather minerals',
                };
            case CharacterRole.ENERGISER:
                return {
                    title: 'Generate Energy',
                    action: handleEnergiserAction,
                    icon: '⚡',
                    description: 'Power up systems',
                };
        }
    };

    const roleAction = getRoleAction();

    return (
        <LinearGradient
            colors={[theme.colors.background.primary, theme.colors.background.secondary] as [string, string]}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>PLANET X5-OPTUS</Text>
                        <Text style={styles.rank}>{gameState.rank.name} - Rank {gameState.rank.level}</Text>
                    </View>

                    {/* Player Stats */}
                    <Card title="YOUR STATUS" neonBorder>
                        <ProgressBar
                            current={gameState.player.health}
                            max={gameState.player.maxHealth}
                            label="Health"
                            color="health"
                        />
                        <View style={styles.spacing} />
                        <ProgressBar
                            current={gameState.player.energy}
                            max={gameState.player.maxEnergy}
                            label="Energy"
                            color="energy"
                        />
                        <View style={styles.spacing} />
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Level</Text>
                                <Text style={styles.statValue}>{gameState.player.level}</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Points</Text>
                                <Text style={styles.statValue}>{gameState.points}</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statLabel}>Minerals</Text>
                                <Text style={styles.statValue}>{gameState.minerals}</Text>
                            </View>
                        </View>
                    </Card>

                    {/* Core Status */}
                    <Card title="SPACECRAFT CORE" style={styles.card}>
                        <ProgressBar
                            current={gameState.coreHealth}
                            max={gameState.maxCoreHealth}
                            label="Core Integrity"
                            color="core"
                        />
                        <Text style={styles.warningText}>
                            {gameState.coreHealth < 300 ? '⚠️ CRITICAL: Core needs immediate repair!' : ''}
                        </Text>
                    </Card>

                    {/* Role Action */}
                    <Card neonBorder style={styles.card}>
                        <View style={styles.actionHeader}>
                            <Text style={styles.actionIcon}>{roleAction.icon}</Text>
                            <Text style={styles.actionTitle}>{gameState.player.role} ACTION</Text>
                        </View>
                        <Text style={styles.actionDescription}>{roleAction.description}</Text>
                        <Button
                            title={roleAction.title}
                            onPress={roleAction.action}
                            variant="primary"
                            size="large"
                            style={styles.actionButton}
                        />
                    </Card>

                    {/* Stats */}
                    <Card title="MISSION STATS" style={styles.card}>
                        {gameState.player.role === CharacterRole.WARRIOR && (
                            <View style={styles.missionStat}>
                                <Text style={styles.missionLabel}>Enemies Eliminated:</Text>
                                <Text style={styles.missionValue}>{enemiesKilled}</Text>
                            </View>
                        )}
                        {gameState.player.role === CharacterRole.BUILDER && (
                            <>
                                <View style={styles.missionStat}>
                                    <Text style={styles.missionLabel}>Structures Built:</Text>
                                    <Text style={styles.missionValue}>{buildingsCreated}</Text>
                                </View>
                                <View style={styles.missionStat}>
                                    <Text style={styles.missionLabel}>Minerals Collected:</Text>
                                    <Text style={styles.missionValue}>{gameState.minerals}</Text>
                                </View>
                            </>
                        )}
                        {gameState.player.role === CharacterRole.ENERGISER && (
                            <View style={styles.missionStat}>
                                <Text style={styles.missionLabel}>Energy Generated:</Text>
                                <Text style={styles.missionValue}>{energyProvided}</Text>
                            </View>
                        )}
                    </Card>

                    {/* Simulate Enemy Attack */}
                    <Button
                        title="⚠️ Incoming Meteoroid!"
                        onPress={handleAlienAttack}
                        variant="danger"
                        size="medium"
                        style={styles.card}
                    />

                    <Button
                        title="Return to Base"
                        onPress={() => navigation.navigate('Home')}
                        variant="secondary"
                        size="medium"
                        style={styles.card}
                    />
                </ScrollView>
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
    scrollContent: {
        padding: theme.spacing.lg,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
        marginTop: theme.spacing.md,
    },
    title: {
        fontSize: theme.fonts.sizes.xxl,
        fontWeight: theme.fonts.weights.heavy,
        color: theme.colors.neon.cyan,
        letterSpacing: 2,
        textShadowColor: theme.colors.neon.cyan,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    rank: {
        fontSize: theme.fonts.sizes.md,
        color: theme.colors.neon.purple,
        marginTop: theme.spacing.xs,
        letterSpacing: 1,
    },
    card: {
        marginTop: theme.spacing.md,
    },
    spacing: {
        height: theme.spacing.md,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: theme.spacing.md,
    },
    statItem: {
        alignItems: 'center',
    },
    statLabel: {
        fontSize: theme.fonts.sizes.sm,
        color: theme.colors.text.muted,
        marginBottom: theme.spacing.xs,
    },
    statValue: {
        fontSize: theme.fonts.sizes.xl,
        color: theme.colors.neon.cyan,
        fontWeight: theme.fonts.weights.bold,
    },
    warningText: {
        color: theme.colors.status.danger,
        fontSize: theme.fonts.sizes.md,
        fontWeight: theme.fonts.weights.bold,
        marginTop: theme.spacing.sm,
        textAlign: 'center',
    },
    actionHeader: {
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    actionIcon: {
        fontSize: 50,
        marginBottom: theme.spacing.sm,
    },
    actionTitle: {
        fontSize: theme.fonts.sizes.xl,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.text.primary,
        letterSpacing: 2,
    },
    actionDescription: {
        fontSize: theme.fonts.sizes.md,
        color: theme.colors.text.secondary,
        textAlign: 'center',
        marginBottom: theme.spacing.lg,
    },
    actionButton: {
        marginTop: theme.spacing.sm,
    },
    missionStat: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    missionLabel: {
        fontSize: theme.fonts.sizes.md,
        color: theme.colors.text.secondary,
    },
    missionValue: {
        fontSize: theme.fonts.sizes.lg,
        color: theme.colors.neon.cyan,
        fontWeight: theme.fonts.weights.bold,
    },
});
