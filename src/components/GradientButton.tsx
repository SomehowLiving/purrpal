import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { designTokens } from '../theme/designTokens';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  icon?: string;
  loading?: boolean;
  fullWidth?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  icon,
  loading = false,
  fullWidth = true,
}) => {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withTiming(0.95, {
        duration: designTokens.animations.durations.fast,
      });
      try {
        ReactNativeHapticFeedback.trigger('impactLight');
      } catch (e) {
        // Haptic feedback not available
      }
    }
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, {
      duration: designTokens.animations.durations.fast,
    });
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      onPress();
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const buttonStyle = [
    styles.button,
    fullWidth ? styles.fullWidth : styles.halfWidth,
    disabled && styles.disabled,
  ];

  if (variant === 'primary' && !disabled) {
    return (
      <AnimatedTouchable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[buttonStyle, animatedStyle]}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={[designTokens.colors.primaryAction, designTokens.colors.primaryAction]}
          style={styles.gradient}
        >
          <View style={styles.content}>
            {icon && <Text style={styles.icon}>{icon}</Text>}
            {loading ? (
              <ActivityIndicator color={designTokens.colors.white} size="small" />
            ) : (
              <Text style={styles.primaryText}>{title}</Text>
            )}
          </View>
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        buttonStyle,
        styles.secondary,
        animatedStyle,
        { borderColor: designTokens.colors.primaryAction },
      ]}
      activeOpacity={0.9}
    >
      <View style={styles.content}>
        {icon && <Text style={[styles.icon, styles.secondaryIcon]}>{icon}</Text>}
        {loading ? (
          <ActivityIndicator color={designTokens.colors.primaryAction} size="small" />
        ) : (
          <Text style={[styles.secondaryText, { color: designTokens.colors.primaryAction }]}>
            {title}
          </Text>
        )}
      </View>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: designTokens.layout.buttonHeight,
    borderRadius: designTokens.layout.borderRadius.sm,
    minHeight: 48,
  },
  fullWidth: {
    width: '100%',
  },
  halfWidth: {
    flex: 1,
    minWidth: '45%',
  },
  gradient: {
    flex: 1,
    borderRadius: designTokens.layout.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondary: {
    backgroundColor: designTokens.colors.transparent,
    borderWidth: 2,
  },
  disabled: {
    backgroundColor: designTokens.colors.disabledBg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 24,
  },
  secondaryIcon: {
    opacity: 0.8,
  },
  primaryText: {
    fontSize: 18,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  secondaryText: {
    fontSize: 18,
    fontWeight: designTokens.typography.weights.bold,
  },
});

