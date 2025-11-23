import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CatAvatar } from '../../components/CatAvatar';
import { CardSelect } from '../../components/CardSelect';
import { GradientButton } from '../../components/GradientButton';
import { designTokens } from '../../theme/designTokens';

interface OutfitItem {
  id: string;
  emoji: string;
  name: string;
  category: string;
  locked: boolean;
  price?: number;
  bundleId?: string;
  equipped: boolean;
}

const categories = ['Hats', 'Glasses', 'Collars', 'Full Outfits'];

const outfitItems: OutfitItem[] = [
  { id: 'hat1', emoji: '🎩', name: 'Top Hat', category: 'Hats', locked: false, equipped: false },
  { id: 'hat2', emoji: '🧢', name: 'Cap', category: 'Hats', locked: true, price: 50 },
  { id: 'glasses1', emoji: '👓', name: 'Glasses', category: 'Glasses', locked: false, equipped: false },
  { id: 'glasses2', emoji: '🕶️', name: 'Sunglasses', category: 'Glasses', locked: true, price: 100 },
  { id: 'collar1', emoji: '🎀', name: 'Bow', category: 'Collars', locked: false, equipped: true },
  { id: 'collar2', emoji: '💎', name: 'Diamond', category: 'Collars', locked: true, price: 200 },
];

interface DressUpScreenProps {
  cat: {
    emoji: string;
    expression: 'happy' | 'neutral' | 'sad';
    outfit: string[];
  };
  onEquip: (itemId: string) => void;
  onBack: () => void;
  onStore: () => void;
}

export const DressUpScreen: React.FC<DressUpScreenProps> = ({
  cat,
  onEquip,
  onBack,
  onStore,
}) => {
  const [activeCategory, setActiveCategory] = useState('Hats');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const filteredItems = outfitItems.filter((item) => item.category === activeCategory);

  const hasFullSet = false; // TODO: Calculate based on bundle ownership

  return (
    <LinearGradient
      colors={designTokens.colors.backgroundGradient}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Dress Up</Text>
        </View>

        {/* Top Half - Cat Avatar */}
        <View style={styles.avatarSection}>
          <CatAvatar
            emoji={cat.emoji}
            size={150}
            expression={cat.expression}
            outfit={cat.outfit}
          />
        </View>

        {/* Bundle CTA */}
        {hasFullSet && (
          <View style={styles.bundleCTA}>
            <LinearGradient
              colors={designTokens.colors.amberGradient}
              style={styles.bundleButton}
            >
              <Text style={styles.bundleButtonText}>WEAR FULL SET</Text>
            </LinearGradient>
          </View>
        )}

        {/* Category Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryTab,
                activeCategory === category && styles.categoryTabActive,
              ]}
              onPress={() => setActiveCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Item Grid */}
        <ScrollView
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {filteredItems.map((item) => (
            <View key={item.id} style={styles.itemCardWrapper}>
              <CardSelect
                emoji={item.emoji}
                name={item.name}
                subtitle={item.equipped ? 'EQUIPPED' : item.locked ? 'LOCKED' : 'AVAILABLE'}
                isActive={selectedItem === item.id || item.equipped}
                onPress={() => !item.locked && setSelectedItem(item.id)}
                width={100}
                height={100}
              />
              {item.locked && (
                <View style={styles.lockedOverlay}>
                  <Text style={styles.lockIcon}>🔒</Text>
                  {item.price && (
                    <Text style={styles.priceText}>{item.price} 🪙</Text>
                  )}
                </View>
              )}
              {item.equipped && (
                <View style={styles.equippedBadge}>
                  <Text style={styles.equippedText}>✓</Text>
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        <View style={styles.buttonContainer}>
          <GradientButton
            title="WEAR THIS"
            onPress={() => selectedItem && onEquip(selectedItem)}
            disabled={!selectedItem}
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: designTokens.layout.spacing.element,
    paddingTop: designTokens.layout.spacing.unit,
  },
  backButton: {
    marginRight: designTokens.layout.spacing.element,
  },
  backText: {
    fontSize: designTokens.typography.sizes.body,
    color: designTokens.colors.primaryAction,
    fontWeight: designTokens.typography.weights.medium,
  },
  headerTitle: {
    fontSize: designTokens.typography.sizes.heading,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
  },
  avatarSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: designTokens.layout.spacing.unit,
    minHeight: 200,
  },
  bundleCTA: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    marginBottom: designTokens.layout.spacing.element,
  },
  bundleButton: {
    borderRadius: designTokens.layout.borderRadius.sm,
    padding: designTokens.layout.spacing.element,
    alignItems: 'center',
  },
  bundleButtonText: {
    fontSize: designTokens.typography.sizes.body,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  categoryContainer: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    gap: designTokens.layout.spacing.item,
    marginBottom: designTokens.layout.spacing.element,
  },
  categoryTab: {
    paddingHorizontal: designTokens.layout.spacing.element,
    paddingVertical: 8,
    borderRadius: designTokens.layout.borderRadius.lg,
    backgroundColor: designTokens.colors.white,
    borderWidth: 2,
    borderColor: designTokens.colors.borderLight,
  },
  categoryTabActive: {
    borderColor: designTokens.colors.amberGradient[0],
    backgroundColor: designTokens.colors.amberGradient[0] + '20',
  },
  categoryText: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textSecondary,
  },
  categoryTextActive: {
    color: designTokens.colors.amberGradient[0],
    fontWeight: designTokens.typography.weights.bold,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: designTokens.layout.spacing.element,
    gap: designTokens.layout.spacing.item,
    justifyContent: 'space-between',
  },
  itemCardWrapper: {
    width: '30%',
    position: 'relative',
  },
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: designTokens.layout.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  priceText: {
    fontSize: designTokens.typography.sizes.caption,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
  },
  equippedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: designTokens.colors.successGradient[0],
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equippedText: {
    fontSize: designTokens.typography.sizes.caption,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  buttonContainer: {
    padding: designTokens.layout.spacing.unit,
    paddingBottom: designTokens.layout.safeAreaBottom + designTokens.layout.spacing.unit,
  },
});

