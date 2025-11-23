import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CardSelect } from '../../components/CardSelect';
import { GradientButton } from '../../components/GradientButton';
import { designTokens } from '../../theme/designTokens';

interface Bundle {
  id: string;
  name: string;
  emoji: string;
  gradient: string[];
  price: string;
  rarity: 'Common' | 'Rare' | 'Epic';
}

const bundles: Bundle[] = [
  {
    id: 'tabby',
    name: 'Tabby Bundle',
    emoji: '🐈',
    gradient: designTokens.colors.amberGradient,
    price: 'Free',
    rarity: 'Common',
  },
  {
    id: 'siamese',
    name: 'Siamese Bundle',
    emoji: '🐱',
    gradient: ['#A855F7', '#EC4899'],
    price: 'Watch Ad',
    rarity: 'Rare',
  },
  {
    id: 'maine',
    name: 'Maine Coon Bundle',
    emoji: '🦁',
    gradient: ['#14B8A6', '#10B981'],
    price: '$2.99',
    rarity: 'Epic',
  },
];

interface BundleSelectionScreenProps {
  onSelect: (bundleId: string) => void;
  onBack: () => void;
}

export const BundleSelectionScreen: React.FC<BundleSelectionScreenProps> = ({
  onSelect,
  onBack,
}) => {
  const [selectedBundle, setSelectedBundle] = useState<string | null>(null);

  const handleSelect = (bundleId: string) => {
    setSelectedBundle(bundleId);
  };

  const handleConfirm = () => {
    if (selectedBundle) {
      onSelect(selectedBundle);
    }
  };

  const selectedBundleData = bundles.find((b) => b.id === selectedBundle);
  const buttonText = selectedBundleData
    ? selectedBundleData.price === 'Free'
      ? `ADOPT ${selectedBundleData.rarity.toUpperCase()}`
      : selectedBundleData.price === 'Watch Ad'
      ? 'WATCH AD'
      : 'BUY BUNDLE'
    : 'SELECT A BUNDLE';

  return (
    <LinearGradient
      colors={designTokens.colors.backgroundGradient}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Pick Your Purr-fect Starter</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
          snapToInterval={280 + 16}
          decelerationRate="fast"
        >
          {bundles.map((bundle) => (
            <View key={bundle.id} style={styles.cardWrapper}>
              <CardSelect
                emoji={bundle.emoji}
                name={bundle.name}
                subtitle={`${bundle.rarity} • ${bundle.price}`}
                isActive={selectedBundle === bundle.id}
                onPress={() => handleSelect(bundle.id)}
                width={280}
                height={200}
                gradient={bundle.gradient}
                showSparkles={selectedBundle === bundle.id}
              />
            </View>
          ))}
        </ScrollView>

        <View style={styles.buttonContainer}>
          <GradientButton
            title={buttonText}
            onPress={handleConfirm}
            disabled={!selectedBundle}
            fullWidth
          />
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
  header: {
    padding: designTokens.layout.spacing.unit,
    paddingTop: designTokens.layout.spacing.unit * 2,
  },
  headerText: {
    fontSize: designTokens.typography.sizes.heading,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
    textAlign: 'center',
  },
  carousel: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    gap: designTokens.layout.spacing.element,
  },
  cardWrapper: {
    marginRight: designTokens.layout.spacing.element,
  },
  buttonContainer: {
    padding: designTokens.layout.spacing.unit,
    paddingBottom: designTokens.layout.safeAreaBottom + designTokens.layout.spacing.unit,
  },
});

