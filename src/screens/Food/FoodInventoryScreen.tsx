import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CardSelect } from '../../components/CardSelect';
import { GradientButton } from '../../components/GradientButton';
import { StatusMeter } from '../../components/StatusMeters';
import { designTokens } from '../../theme/designTokens';

interface FoodItem {
  id: string;
  emoji: string;
  name: string;
  quantity: number;
  locked: boolean;
  bundleId?: string;
}

const foodItems: FoodItem[] = [
  { id: 'fish', emoji: '🐟', name: 'Fish', quantity: 5, locked: false },
  { id: 'tuna', emoji: '🐠', name: 'Tuna', quantity: 3, locked: false },
  { id: 'chicken', emoji: '🍗', name: 'Chicken', quantity: 2, locked: false },
  { id: 'milk', emoji: '🥛', name: 'Milk', quantity: 1, locked: false },
  { id: 'treat', emoji: '🍪', name: 'Treat', quantity: 0, locked: true },
  { id: 'salmon', emoji: '🐟', name: 'Salmon', quantity: 0, locked: true },
];

const filters = ['All', 'Fresh', 'Treats', 'Bundles'];

interface FoodInventoryScreenProps {
  hunger: number;
  onFeed: (foodId: string) => void;
  onBack: () => void;
  onStore: () => void;
}

export const FoodInventoryScreen: React.FC<FoodInventoryScreenProps> = ({
  hunger,
  onFeed,
  onBack,
  onStore,
}) => {
  const [selectedFood, setSelectedFood] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredFood = foodItems.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Bundles') return item.bundleId;
    return !item.locked;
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
          <Text style={styles.headerTitle}>Pantry</Text>
        </View>

        <View style={styles.meterContainer}>
          <StatusMeter
            label="Hunger"
            value={hunger}
            emoji="🍽️"
            type="hunger"
            height={32}
          />
        </View>

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => (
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

        {/* Food Grid */}
        <ScrollView
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {filteredFood.map((item) => (
            <View key={item.id} style={styles.foodCardWrapper}>
              <CardSelect
                emoji={item.emoji}
                name={item.name}
                subtitle={item.quantity > 0 ? `${item.quantity}x` : 'LOCKED'}
                isActive={selectedFood === item.id}
                onPress={() => !item.locked && setSelectedFood(item.id)}
                width={100}
                height={100}
              />
              {item.locked && (
                <View style={styles.lockedOverlay}>
                  <Text style={styles.lockIcon}>🔒</Text>
                  <TouchableOpacity
                    style={styles.storeButton}
                    onPress={onStore}
                  >
                    <Text style={styles.storeButtonText}>STORE</Text>
                  </TouchableOpacity>
                </View>
              )}
              {item.quantity > 0 && (
                <View style={styles.quantityBadge}>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        <View style={styles.buttonContainer}>
          <GradientButton
            title="SERVE FOOD"
            onPress={() => selectedFood && onFeed(selectedFood)}
            disabled={!selectedFood}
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
  meterContainer: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    marginBottom: designTokens.layout.spacing.element,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: designTokens.layout.spacing.element,
    gap: designTokens.layout.spacing.item,
    justifyContent: 'space-between',
  },
  foodCardWrapper: {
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
    marginBottom: 8,
  },
  storeButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: designTokens.layout.borderRadius.sm,
    backgroundColor: designTokens.colors.amberGradient[0],
  },
  storeButtonText: {
    fontSize: designTokens.typography.sizes.caption,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  quantityBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: designTokens.colors.warningCoral,
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: designTokens.typography.sizes.caption,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  buttonContainer: {
    padding: designTokens.layout.spacing.unit,
    paddingBottom: designTokens.layout.safeAreaBottom + designTokens.layout.spacing.unit,
  },
});

