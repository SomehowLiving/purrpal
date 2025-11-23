import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { GradientButton } from '../../components/GradientButton';
import { designTokens } from '../../theme/designTokens';

interface WelcomeScreenProps {
  onStart: () => void;
  onSkip: () => void;
}

const AnimatedText = Animated.createAnimatedComponent(Text);

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onSkip }) => {
  const bounceY = useSharedValue(0);
  const spin = useSharedValue(0);

  React.useEffect(() => {
    bounceY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 1000 }),
        withTiming(0, { duration: 1000 })
      ),
      -1,
      false
    );

    spin.value = withRepeat(
      withTiming(360, { duration: 1000 }),
      -1,
      false
    );
  }, []);

  const animatedBounceStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bounceY.value }],
  }));

  const animatedSpinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value}deg` }],
  }));

  return (
    <LinearGradient
      colors={designTokens.colors.backgroundGradient}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>I have a code</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Animated.View style={[styles.emojiContainer, animatedBounceStyle]}>
            <Text style={styles.emoji}>🐱</Text>
          </Animated.View>

          <Text style={styles.title}>Welcome to PurrPal!</Text>
          <Text style={styles.subtitle}>
            Let's find you a fur-ever friend
          </Text>

          <View style={styles.buttonContainer}>
            <GradientButton
              title="START ADVENTURE"
              onPress={onStart}
              icon="🧶"
              fullWidth
            />
          </View>
        </View>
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
  skipButton: {
    alignSelf: 'flex-end',
    padding: designTokens.layout.spacing.element,
    marginTop: designTokens.layout.spacing.element,
    marginRight: designTokens.layout.spacing.element,
  },
  skipText: {
    fontSize: designTokens.typography.sizes.micro,
    color: designTokens.colors.primaryAction,
    fontWeight: designTokens.typography.weights.medium,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: designTokens.layout.spacing.unit,
  },
  emojiContainer: {
    marginBottom: designTokens.layout.spacing.unit,
  },
  emoji: {
    fontSize: 96,
  },
  title: {
    fontSize: designTokens.typography.sizes.title,
    fontWeight: designTokens.typography.weights.extrabold,
    color: designTokens.colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: designTokens.typography.sizes.body,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textSecondary,
    textAlign: 'center',
    marginBottom: designTokens.layout.spacing.unit * 2,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: designTokens.layout.spacing.unit,
  },
});

