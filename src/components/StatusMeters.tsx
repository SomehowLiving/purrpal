import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';
import { designTokens } from '../theme/designTokens';

interface StatusMeterProps {
  label: string;
  value: number; // 0-100
  emoji: string;
  type: 'hunger' | 'happiness' | 'style';
  height?: number;
}

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export const StatusMeter: React.FC<StatusMeterProps> = ({
  label,
  value,
  emoji,
  type,
  height = 8,
}) => {
  const progress = useDerivedValue(() => {
    return withTiming(Math.max(0, Math.min(100, value)), {
      duration: 500,
    });
  }, [value]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value}%`,
    };
  });

  const getGradientColors = () => {
    switch (type) {
      case 'hunger':
        // Full (green) to empty (coral)
        return value > 50
          ? ['#10B981', '#6EE7B7']
          : ['#FB7185', '#EF4444'];
      case 'happiness':
        return designTokens.colors.amberGradient;
      case 'style':
        return value > 0 ? ['#A855F7', '#EC4899'] : ['#CBD5E1', '#CBD5E1'];
      default:
        return designTokens.colors.amberGradient;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={[styles.track, { height }]}>
        <AnimatedLinearGradient
          colors={getGradientColors()}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, animatedStyle, { height }]}
        />
      </View>
    </View>
  );
};

interface StatusMetersProps {
  hunger: number;
  happiness: number;
  style: number;
  showLabels?: boolean;
  height?: number;
}

export const StatusMeters: React.FC<StatusMetersProps> = ({
  hunger,
  happiness,
  style,
  showLabels = true,
  height = 8,
}) => {
  return (
    <View style={styles.metersContainer}>
      {showLabels && (
        <StatusMeter
          label="Hunger"
          value={hunger}
          emoji="🍽️"
          type="hunger"
          height={height}
        />
      )}
      {showLabels && (
        <StatusMeter
          label="Happiness"
          value={happiness}
          emoji="⭐"
          type="happiness"
          height={height}
        />
      )}
      {showLabels && (
        <StatusMeter
          label="Style"
          value={style}
          emoji="✨"
          type="style"
          height={height}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  metersContainer: {
    gap: designTokens.layout.spacing.item,
  },
  container: {
    gap: 8,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textSecondary,
  },
  emoji: {
    fontSize: 16,
  },
  track: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: designTokens.colors.borderLight,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});

