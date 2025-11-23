import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSequence,
  withRepeat,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import { designTokens } from '../theme/designTokens';

interface CatAvatarProps {
  emoji?: string;
  size?: number;
  expression?: 'happy' | 'neutral' | 'sad';
  onTap?: () => void;
  onDoubleTap?: () => void;
  outfit?: string[];
}

const AnimatedView = Animated.createAnimatedComponent(View);

export const CatAvatar: React.FC<CatAvatarProps> = ({
  emoji = '🐱',
  size = 120,
  expression = 'neutral',
  onTap,
  onDoubleTap,
  outfit = [],
}) => {
  const blinkOpacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const tilt = useSharedValue(0);
  const lastTap = useSharedValue(0);

  // Blink animation every 3 seconds
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      blinkOpacity.value = withSequence(
        withTiming(0, { duration: 150 }),
        withTiming(1, { duration: 150 })
      );
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  const handleTap = () => {
    const now = Date.now();
    if (now - lastTap.value < 300) {
      // Double tap
      lastTap.value = 0;
      tilt.value = withSequence(
        withSpring(-5, { damping: 0.7 }),
        withSpring(5, { damping: 0.7 }),
        withSpring(0, { damping: 0.7 })
      );
      onDoubleTap?.();
    } else {
      // Single tap - tail wag
      lastTap.value = now;
      rotation.value = withSequence(
        withSpring(10, { damping: 0.7 }),
        withSpring(-10, { damping: 0.7 }),
        withSpring(0, { damping: 0.7 })
      );
      onTap?.();
    }
  };

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
      { rotateZ: `${tilt.value}deg` },
    ],
  }));

  const animatedBlinkStyle = useAnimatedStyle(() => ({
    opacity: blinkOpacity.value,
  }));

  const getExpressionEmoji = () => {
    switch (expression) {
      case 'happy':
        return '😸';
      case 'sad':
        return '😿';
      default:
        return emoji;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handleTap}
      style={styles.container}
    >
      <AnimatedView style={[styles.avatarContainer, { width: size, height: size }, animatedContainerStyle]}>
        <LinearGradient
          colors={['transparent', 'rgba(255, 229, 217, 0.6)']}
          style={[StyleSheet.absoluteFill, { borderRadius: size / 2 }]}
        />
        <View style={[styles.avatar, { width: size, height: size }]}>
          <AnimatedView style={animatedBlinkStyle}>
            <Text style={[styles.emoji, { fontSize: size * 0.6 }]}>
              {getExpressionEmoji()}
            </Text>
          </AnimatedView>
          {outfit.map((item, index) => (
            <Text key={index} style={[styles.outfit, { fontSize: size * 0.3 }]}>
              {item}
            </Text>
          ))}
        </View>
      </AnimatedView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emoji: {
    textAlign: 'center',
  },
  outfit: {
    position: 'absolute',
    textAlign: 'center',
  },
});

