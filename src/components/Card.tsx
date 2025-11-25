import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme';

interface CardProps {
    children: React.ReactNode;
    title?: string;
    neonBorder?: boolean;
    style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({ children, title, neonBorder = false, style }) => {
    if (neonBorder) {
        return (
            <LinearGradient
                colors={[theme.colors.neon.cyan, theme.colors.neon.purple] as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.gradientBorder, style]}
            >
                <View style={[styles.card, styles.cardWithBorder]}>
                    {title && <Text style={styles.title}>{title}</Text>}
                    {children}
                </View>
            </LinearGradient>
        );
    }

    return (
        <View style={[styles.card, style]}>
            {title && <Text style={styles.title}>{title}</Text>}
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    gradientBorder: {
        borderRadius: theme.borderRadius.lg,
        padding: 2,
    },
    card: {
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    cardWithBorder: {
        borderWidth: 0,
    },
    title: {
        color: theme.colors.text.primary,
        fontSize: theme.fonts.sizes.lg,
        fontWeight: theme.fonts.weights.bold,
        marginBottom: theme.spacing.md,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});
