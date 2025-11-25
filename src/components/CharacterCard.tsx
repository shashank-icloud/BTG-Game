import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from './Card';
import { CharacterRole } from '../types/game.types';
import { theme } from '../theme';

interface CharacterCardProps {
    role: CharacterRole;
    name: string;
    description: string;
    onSelect: () => void;
    isSelected: boolean;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
    role,
    name,
    description,
    onSelect,
    isSelected,
}) => {
    const getRoleColor = () => {
        switch (role) {
            case CharacterRole.WARRIOR:
                return theme.colors.roles.warrior;
            case CharacterRole.BUILDER:
                return theme.colors.roles.builder;
            case CharacterRole.ENERGISER:
                return theme.colors.roles.energiser;
            default:
                return theme.colors.neon.cyan;
        }
    };

    const getRoleIcon = () => {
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

    return (
        <TouchableOpacity onPress={onSelect} activeOpacity={0.8}>
            <Card neonBorder={isSelected} style={styles.card}>
                <View style={[styles.iconContainer, { backgroundColor: getRoleColor() }]}>
                    <Text style={styles.icon}>{getRoleIcon()}</Text>
                </View>
                <Text style={[styles.roleName, { color: getRoleColor() }]}>{name}</Text>
                <Text style={styles.description}>{description}</Text>
                {isSelected && <Text style={styles.selectedText}>SELECTED</Text>}
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 5,
    },
    icon: {
        fontSize: 40,
    },
    roleName: {
        fontSize: theme.fonts.sizes.xl,
        fontWeight: theme.fonts.weights.bold,
        marginBottom: theme.spacing.sm,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    description: {
        color: theme.colors.text.secondary,
        fontSize: theme.fonts.sizes.md,
        textAlign: 'center',
        lineHeight: 20,
    },
    selectedText: {
        color: theme.colors.neon.cyan,
        fontSize: theme.fonts.sizes.sm,
        fontWeight: theme.fonts.weights.bold,
        marginTop: theme.spacing.sm,
        letterSpacing: 2,
    },
});
