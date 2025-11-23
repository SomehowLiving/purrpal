import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { GradientButton } from '../../components/GradientButton';
import { designTokens } from '../../theme/designTokens';

interface Bundle {
  id: string;
  name: string;
  items: string[];
  price: string;
  gradient: string[];
  featured: boolean;
}

const bundles: Bundle[] = [
  {
    id: 'royal',
    name: 'Royal Set',
    items: ['🎩', '👓', '🎀'],
    price: '$4.99',
    gradient: ['#A855F7', '#EC4899'],
    featured: true,
  },
  {
    id: 'casual',
    name: 'Casual Bundle',
    items: ['🧢', '🕶️', '💎'],
    price: '$2.99',
    gradient: designTokens.colors.amberGradient,
    featured: false,
  },
  {
    id: 'premium',
    name: 'Premium Pack',
    items: ['👑', '💍', '🌟'],
    price: '$9.99',
    gradient: ['#14B8A6', '#10B981'],
    featured: true,
  },
];

interface BundleStoreScreenProps {
  onPurchase: (bundleId: string) => void;
  onBack: () => void;
}

export const BundleStoreScreen: React.FC<BundleStoreScreenProps> = ({
  onPurchase,
  onBack,
}) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredBundles = bundles.filter((bundle) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'New') return bundle.featured;
    return true;
  });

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
          <Text style={styles.headerTitle}>Bundle Store</Text>
        </View>

        {/* Hero Carousel */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.heroCarousel}
          snapToInterval={300}
          decelerationRate="fast"
        >
          {bundles
            .filter((b) => b.featured)
            .map((bundle) => (
              <View key={bundle.id} style={styles.heroCard}>
                <LinearGradient
                  colors={bundle.gradient}
                  style={styles.heroGradient}
                >
                  <Text style={styles.heroTitle}>{bundle.name}</Text>
                  <View style={styles.heroItems}>
                    {bundle.items.map((item, index) => (
                      <Text key={index} style={styles.heroItemEmoji}>
                        {item}
                      </Text>
                    ))}
                  </View>
                  <Text style={styles.heroPrice}>{bundle.price}</Text>
                </LinearGradient>
              </View>
            ))}
        </ScrollView>

        {/* Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {['All', 'New', 'Popular', 'Limited'].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                activeFilter === filter && styles.filterTabActive,
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter && styles.filterTextActive,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Bundle List */}
        <ScrollView
          contentContainerStyle={styles.bundleList}
          showsVerticalScrollIndicator={false}
        >
          {filteredBundles.map((bundle) => (
            <View key={bundle.id} style={styles.bundleCard}>
              <View style={styles.bundlePreview}>
                {bundle.items.map((item, index) => (
                  <View key={index} style={styles.previewItem}>
                    <Text style={styles.previewEmoji}>{item}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.bundleInfo}>
                <Text style={styles.bundleName}>{bundle.name}</Text>
                <View style={styles.priceContainer}>
                  <LinearGradient
                    colors={designTokens.colors.amberGradient}
                    style={styles.priceBadge}
                  >
                    <Text style={styles.priceText}>{bundle.price}</Text>
                  </LinearGradient>
                </View>
                <GradientButton
                  title="GET BUNDLE"
                  onPress={() => onPurchase(bundle.id)}
                  fullWidth={false}
                  variant="primary"
                />
              </View>
            </View>
          ))}
        </ScrollView>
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
  heroCarousel: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    gap: designTokens.layout.spacing.element,
    marginBottom: designTokens.layout.spacing.unit,
  },
  heroCard: {
    width: 280,
    height: 180,
    borderRadius: designTokens.layout.borderRadius.lg,
    overflow: 'hidden',
    ...designTokens.layout.cardShadow,
  },
  heroGradient: {
    flex: 1,
    padding: designTokens.layout.spacing.unit,
    justifyContent: 'space-between',
  },
  heroTitle: {
    fontSize: designTokens.typography.sizes.heading,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  heroItems: {
    flexDirection: 'row',
    gap: designTokens.layout.spacing.item,
  },
  heroItemEmoji: {
    fontSize: 32,
  },
  heroPrice: {
    fontSize: designTokens.typography.sizes.body,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  filterContainer: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    gap: designTokens.layout.spacing.item,
    marginBottom: designTokens.layout.spacing.element,
  },
  filterTab: {
    paddingHorizontal: designTokens.layout.spacing.element,
    paddingVertical: 8,
    borderRadius: designTokens.layout.borderRadius.lg,
    backgroundColor: designTokens.colors.white,
    borderWidth: 2,
    borderColor: designTokens.colors.borderLight,
  },
  filterTabActive: {
    borderColor: designTokens.colors.amberGradient[0],
    backgroundColor: designTokens.colors.amberGradient[0] + '20',
  },
  filterText: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textSecondary,
  },
  filterTextActive: {
    color: designTokens.colors.amberGradient[0],
    fontWeight: designTokens.typography.weights.bold,
  },
  bundleList: {
    padding: designTokens.layout.spacing.unit,
    gap: designTokens.layout.spacing.element,
    paddingBottom: designTokens.layout.safeAreaBottom + designTokens.layout.spacing.unit * 2,
  },
  bundleCard: {
    flexDirection: 'row',
    backgroundColor: designTokens.colors.white,
    borderRadius: designTokens.layout.borderRadius.lg,
    padding: designTokens.layout.spacing.element,
    ...designTokens.layout.cardShadow,
    gap: designTokens.layout.spacing.element,
  },
  bundlePreview: {
    flexDirection: 'row',
    gap: designTokens.layout.spacing.item,
    alignItems: 'center',
  },
  previewItem: {
    width: 48,
    height: 48,
    borderRadius: designTokens.layout.borderRadius.sm,
    backgroundColor: designTokens.colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewEmoji: {
    fontSize: 24,
  },
  bundleInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  bundleName: {
    fontSize: designTokens.typography.sizes.body,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
    marginBottom: designTokens.layout.spacing.item,
  },
  priceContainer: {
    marginBottom: designTokens.layout.spacing.item,
  },
  priceBadge: {
    paddingHorizontal: designTokens.layout.spacing.element,
    paddingVertical: 6,
    borderRadius: designTokens.layout.borderRadius.lg,
    alignSelf: 'flex-start',
  },
  priceText: {
    fontSize: designTokens.typography.sizes.body,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
});

