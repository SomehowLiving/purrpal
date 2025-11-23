import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { designTokens } from '../theme/designTokens';

interface CardSelectProps {
  emoji?: string;
  name: string;
  subtitle?: string;
  isActive?: boolean;
  onPress: () => void;
  width?: number;
  height?: number;
  gradient?: string[];
  showSparkles?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const CardSelect: React.FC<CardSelectProps> = ({
  emoji,
  name,
  subtitle,
  isActive = false,
  onPress,
  width,
  height = 120,
  gradient,
  showSparkles = false,
}) => {
  const scale = useSharedValue(1);
  const borderWidth = useSharedValue(0);

  const handlePressIn = () => {
    scale.value = withSpring(1.05, {
      damping: designTokens.animations.spring.damping,
      stiffness: designTokens.animations.spring.stiffness,
    });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: designTokens.animations.spring.damping,
      stiffness: designTokens.animations.spring.stiffness,
    });
  };

  React.useEffect(() => {
    borderWidth.value = withTiming(isActive ? 8 : 0, {
      duration: designTokens.animations.durations.medium,
    });
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    borderWidth: borderWidth.value,
  }));

  return (
    <AnimatedTouchable
      activeOpacity={0.9}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        animatedStyle,
        { width, height },
        isActive && styles.activeContainer,
      ]}
    >
      {isActive && gradient ? (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <View style={styles.background} />
      )}
      <View style={styles.content}>
        {emoji && <Text style={styles.emoji}>{emoji}</Text>}
        <Text style={styles.name}>{name}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: designTokens.layout.borderRadius.lg,
    backgroundColor: designTokens.colors.white,
    ...designTokens.layout.cardShadow,
    borderColor: 'transparent',
    overflow: 'hidden',
    minHeight: 48,
  },
  activeContainer: {
    borderColor: designTokens.colors.amberGradient[0],
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: designTokens.colors.white,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: designTokens.layout.spacing.element,
  },
  emoji: {
    fontSize: 48,
    marginBottom: designTokens.layout.spacing.item,
  },
  name: {
    fontSize: designTokens.typography.sizes.heading,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});

