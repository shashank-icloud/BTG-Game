import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme';

interface ProgressBarProps {
    current: number;
    max: number;
    label?: string;
    showPercentage?: boolean;
    color?: 'health' | 'energy' | 'core' | 'experience';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    current,
    max,
    label,
    showPercentage = true,
    color = 'health',
}) => {
    const percentage = Math.min(100, Math.max(0, (current / max) * 100));

    const getColors = (): [string, string] => {
        switch (color) {
            case 'health':
                return [theme.colors.status.danger, '#ff6699'];
            case 'energy':
                return [theme.colors.neon.blue, theme.colors.neon.cyan];
            case 'core':
                if (percentage > 66) return [theme.colors.core.healthy, theme.colors.neon.cyan];
                if (percentage > 33) return [theme.colors.core.damaged, '#ffcc00'];
                return [theme.colors.core.critical, '#ff6699'];
            case 'experience':
                return [theme.colors.neon.purple, theme.colors.neon.pink];
            default:
                return [theme.colors.neon.cyan, theme.colors.neon.purple];
        }
    };

    return (
        <View style={styles.container}>
            {label && (
                <View style={styles.labelContainer}>
                    <Text style={styles.label}>{label}</Text>
                    {showPercentage && (
                        <Text style={styles.percentage}>
                            {current} / {max}
                        </Text>
                    )}
                </View>
            )}
            <View style={styles.barContainer}>
                <LinearGradient
                    colors={getColors()}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.bar, { width: `${percentage}%` }]}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    labelContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.xs,
    },
    label: {
        color: theme.colors.text.primary,
        fontSize: theme.fonts.sizes.sm,
        fontWeight: theme.fonts.weights.semibold,
    },
    percentage: {
        color: theme.colors.text.secondary,
        fontSize: theme.fonts.sizes.sm,
    },
    barContainer: {
        height: 10,
        backgroundColor: theme.colors.background.tertiary,
        borderRadius: theme.borderRadius.sm,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    bar: {
        height: '100%',
        borderRadius: theme.borderRadius.sm,
    },
});
