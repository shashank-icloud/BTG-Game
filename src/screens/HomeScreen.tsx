import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { theme } from '../theme';

interface HomeScreenProps {
    navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    return (
        <LinearGradient
            colors={[theme.colors.background.primary, theme.colors.background.secondary] as [string, string]}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>BEYOND THE GALAXY</Text>
                        <Text style={styles.subtitle}>X5-OPTUS MISSION</Text>
                    </View>

                    <Card neonBorder style={styles.storyCard}>
                        <Text style={styles.storyText}>
                            🌍 Earth is under siege by devastating meteoroids...
                        </Text>
                        <Text style={styles.storyText}>
                            🚀 Humanity's last hope: Planet X5-Optus
                        </Text>
                        <Text style={styles.storyText}>
                            👽 But the planet is hostile with alien enemies...
                        </Text>
                        <Text style={styles.storyText}>
                            ⚡ Your mission: Protect the Core, Fight the Aliens, Build the Future!
                        </Text>
                    </Card>

                    <View style={styles.menuContainer}>
                        <Button
                            title="Start Mission"
                            onPress={() => navigation.navigate('CharacterSelection')}
                            variant="primary"
                            size="large"
                        />
                        <Button
                            title="Leaderboard"
                            onPress={() => navigation.navigate('Leaderboard')}
                            variant="secondary"
                            size="medium"
                            style={styles.menuButton}
                        />
                        <Button
                            title="Inventory"
                            onPress={() => navigation.navigate('Inventory')}
                            variant="secondary"
                            size="medium"
                            style={styles.menuButton}
                        />
                    </View>

                    <View style={styles.rolesContainer}>
                        <Text style={styles.rolesTitle}>CHOOSE YOUR ROLE</Text>
                        <View style={styles.roleRow}>
                            <View style={styles.roleItem}>
                                <Text style={styles.roleIcon}>⚔️</Text>
                                <Text style={[styles.roleName, { color: theme.colors.roles.warrior }]}>
                                    WARRIOR
                                </Text>
                                <Text style={styles.roleDesc}>Fight Aliens</Text>
                            </View>
                            <View style={styles.roleItem}>
                                <Text style={styles.roleIcon}>🔧</Text>
                                <Text style={[styles.roleName, { color: theme.colors.roles.builder }]}>
                                    BUILDER
                                </Text>
                                <Text style={styles.roleDesc}>Protect Core</Text>
                            </View>
                            <View style={styles.roleItem}>
                                <Text style={styles.roleIcon}>⚡</Text>
                                <Text style={[styles.roleName, { color: theme.colors.roles.energiser }]}>
                                    ENERGISER
                                </Text>
                                <Text style={styles.roleDesc}>Power Systems</Text>
                            </View>
                        </View>
                    </View>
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
        marginBottom: theme.spacing.xl,
        marginTop: theme.spacing.xl,
    },
    title: {
        fontSize: theme.fonts.sizes.title,
        fontWeight: theme.fonts.weights.heavy,
        color: theme.colors.neon.cyan,
        textAlign: 'center',
        letterSpacing: 2,
        textShadowColor: theme.colors.neon.cyan,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    subtitle: {
        fontSize: theme.fonts.sizes.lg,
        fontWeight: theme.fonts.weights.semibold,
        color: theme.colors.neon.purple,
        marginTop: theme.spacing.sm,
        letterSpacing: 3,
    },
    storyCard: {
        marginBottom: theme.spacing.xl,
    },
    storyText: {
        color: theme.colors.text.secondary,
        fontSize: theme.fonts.sizes.md,
        lineHeight: 24,
        marginBottom: theme.spacing.sm,
    },
    menuContainer: {
        marginBottom: theme.spacing.xl,
    },
    menuButton: {
        marginTop: theme.spacing.md,
    },
    rolesContainer: {
        marginTop: theme.spacing.lg,
    },
    rolesTitle: {
        fontSize: theme.fonts.sizes.xl,
        fontWeight: theme.fonts.weights.bold,
        color: theme.colors.text.primary,
        textAlign: 'center',
        marginBottom: theme.spacing.lg,
        letterSpacing: 2,
    },
    roleRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    roleItem: {
        alignItems: 'center',
        flex: 1,
    },
    roleIcon: {
        fontSize: 40,
        marginBottom: theme.spacing.sm,
    },
    roleName: {
        fontSize: theme.fonts.sizes.md,
        fontWeight: theme.fonts.weights.bold,
        marginBottom: theme.spacing.xs,
        letterSpacing: 1,
    },
    roleDesc: {
        fontSize: theme.fonts.sizes.sm,
        color: theme.colors.text.muted,
        textAlign: 'center',
    },
});
