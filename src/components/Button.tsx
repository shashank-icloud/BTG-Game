import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger' | 'success';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    style,
}) => {
    const getGradientColors = (): [string, string] => {
        switch (variant) {
            case 'primary':
                return [theme.colors.neon.cyan, theme.colors.neon.purple];
            case 'secondary':
                return [theme.colors.background.card, theme.colors.background.tertiary];
            case 'danger':
                return [theme.colors.status.danger, '#cc0033'];
            case 'success':
                return [theme.colors.status.success, '#00cc66'];
            default:
                return [theme.colors.neon.cyan, theme.colors.neon.purple];
        }
    };

    const getSize = () => {
        switch (size) {
            case 'small':
                return { paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing.md };
            case 'large':
                return { paddingVertical: theme.spacing.lg, paddingHorizontal: theme.spacing.xl };
            default:
                return { paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.lg };
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled}
            style={[styles.container, disabled && styles.disabled, style]}
            activeOpacity={0.8}
        >
            <LinearGradient
                colors={disabled ? ['#4a5568', '#4a5568'] as [string, string] : getGradientColors()}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.gradient, getSize()]}
            >
                <Text style={[styles.text, disabled && styles.disabledText]}>{title}</Text>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: theme.borderRadius.md,
        overflow: 'hidden',
        shadowColor: theme.colors.neon.cyan,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 5,
    },
    gradient: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: theme.colors.text.primary,
        fontSize: theme.fonts.sizes.lg,
        fontWeight: theme.fonts.weights.bold,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    disabled: {
        shadowOpacity: 0,
    },
    disabledText: {
        color: theme.colors.text.disabled,
    },
});
