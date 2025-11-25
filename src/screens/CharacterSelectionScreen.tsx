import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CharacterCard } from '../components/CharacterCard';
import { Button } from '../components/Button';
import { CharacterRole } from '../types/game.types';
import { useGame } from '../context/GameContext';
import { theme } from '../theme';

interface CharacterSelectionScreenProps {
    navigation: any;
}

export const CharacterSelectionScreen: React.FC<CharacterSelectionScreenProps> = ({
    navigation,
}) => {
    const { gameState, updateCharacter } = useGame();
    const [selectedRole, setSelectedRole] = useState<CharacterRole>(gameState.player.role);

    const handleRoleSelect = (role: CharacterRole) => {
        setSelectedRole(role);
    };

    const handleConfirm = () => {
        // Update character stats based on role
        let stats = {};
        let appearance = { ...gameState.player.appearance };

        switch (selectedRole) {
            case CharacterRole.WARRIOR:
                stats = {
                    attack: 15,
                    defense: 8,
                    criticalChance: 0.15,
                };
                appearance.armorColor = theme.colors.roles.warrior;
                break;
            case CharacterRole.BUILDER:
                stats = {
                    buildSpeed: 10,
                    repairEfficiency: 12,
                    resourceGathering: 15,
                };
                appearance.armorColor = theme.colors.roles.builder;
                break;
            case CharacterRole.ENERGISER:
                stats = {
                    energyGeneration: 20,
                    energyCapacity: 150,
                    energyTransferRate: 10,
                };
                appearance.armorColor = theme.colors.roles.energiser;
                break;
        }

        updateCharacter({
            role: selectedRole,
            stats,
            appearance,
        });

        navigation.navigate('Gameplay');
    };

    return (
        <LinearGradient
            colors={[theme.colors.background.primary, theme.colors.background.secondary] as [string, string]}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.title}>SELECT YOUR ROLE</Text>
                    <Text style={styles.subtitle}>Choose wisely - Your role determines your abilities</Text>

                    <CharacterCard
                        role={CharacterRole.WARRIOR}
                        name="WARRIOR"
                        description="Master of combat. Fight alien enemies and protect the team with superior firepower and defensive capabilities."
                        onSelect={() => handleRoleSelect(CharacterRole.WARRIOR)}
                        isSelected={selectedRole === CharacterRole.WARRIOR}
                    />

                    <CharacterCard
                        role={CharacterRole.BUILDER}
                        name="BUILDER"
                        description="The foundation keeper. Build shelters, repair the core, and gather minerals essential for survival."
                        onSelect={() => handleRoleSelect(CharacterRole.BUILDER)}
                        isSelected={selectedRole === CharacterRole.BUILDER}
                    />

                    <CharacterCard
                        role={CharacterRole.ENERGISER}
                        name="ENERGISER"
                        description="Power specialist. Generate and distribute energy to teammates and maintain the core orbit systems."
                        onSelect={() => handleRoleSelect(CharacterRole.ENERGISER)}
                        isSelected={selectedRole === CharacterRole.ENERGISER}
                    />

                    <Button
                        title="Confirm Selection"
                        onPress={handleConfirm}
                        variant="primary"
                        size="large"
                        style={styles.confirmButton}
                    />

                    <Button
                        title="Back"
                        onPress={() => navigation.goBack()}
                        variant="secondary"
                        size="medium"
                        style={styles.backButton}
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
    title: {
        fontSize: theme.fonts.sizes.xxxl,
        fontWeight: theme.fonts.weights.heavy,
        color: theme.colors.neon.cyan,
        textAlign: 'center',
        marginTop: theme.spacing.xl,
        marginBottom: theme.spacing.sm,
        letterSpacing: 2,
        textShadowColor: theme.colors.neon.cyan,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    subtitle: {
        fontSize: theme.fonts.sizes.md,
        color: theme.colors.text.secondary,
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
    },
    confirmButton: {
        marginTop: theme.spacing.xl,
    },
    backButton: {
        marginTop: theme.spacing.md,
    },
});
