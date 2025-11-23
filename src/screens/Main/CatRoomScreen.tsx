import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CatAvatar } from '../../components/CatAvatar';
import { GradientButton } from '../../components/GradientButton';
import { StatusMeters } from '../../components/StatusMeters';
import { designTokens } from '../../theme/designTokens';

interface CatRoomScreenProps {
  cat: {
    name: string;
    emoji: string;
    level: number;
    hunger: number;
    happiness: number;
    style: number;
    coins: number;
    gems: number;
    expression: 'happy' | 'neutral' | 'sad';
    outfit: string[];
  };
  onFeed: () => void;
  onDressUp: () => void;
  onPlay: () => void;
  onShop: () => void;
}

export const CatRoomScreen: React.FC<CatRoomScreenProps> = ({
  cat,
  onFeed,
  onDressUp,
  onPlay,
  onShop,
}) => {
  return (
    <LinearGradient
      colors={designTokens.colors.backgroundGradient}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <View style={styles.levelBadge}>
            <LinearGradient
              colors={designTokens.colors.amberGradient}
              style={styles.badgeGradient}
            >
              <Text style={styles.badgeText}>Lv {cat.level}</Text>
            </LinearGradient>
          </View>
          <View style={styles.currencyRow}>
            <View style={styles.currencyItem}>
              <Text style={styles.currencyIcon}>🪙</Text>
              <Text style={styles.currencyText}>{cat.coins}</Text>
            </View>
            <View style={styles.currencyItem}>
              <Text style={styles.currencyIcon}>💎</Text>
              <Text style={styles.currencyText}>{cat.gems}</Text>
            </View>
          </View>
        </View>

        {/* Central Stage */}
        <View style={styles.stage}>
          <View style={styles.avatarWrapper}>
            <CatAvatar
              emoji={cat.emoji}
              size={120}
              expression={cat.expression}
              outfit={cat.outfit}
            />
          </View>
          <Text style={styles.catName}>{cat.name}</Text>
        </View>

        {/* Status Meters */}
        <View style={styles.metersContainer}>
          <StatusMeters
            hunger={cat.hunger}
            happiness={cat.happiness}
            style={cat.style}
          />
        </View>

        {/* Action Grid */}
        <View style={styles.actionGrid}>
          <GradientButton
            title="FEED ME"
            onPress={onFeed}
            icon="🐟"
            fullWidth={false}
            variant="secondary"
          />
          <GradientButton
            title="DRESS UP"
            onPress={onDressUp}
            icon="🎀"
            fullWidth={false}
            variant="secondary"
          />
          <GradientButton
            title="PLAY"
            onPress={onPlay}
            icon="🧶"
            fullWidth={false}
            variant="secondary"
          />
          <GradientButton
            title="SHOP"
            onPress={onShop}
            icon="🛒"
            fullWidth={false}
            variant="secondary"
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
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: designTokens.layout.spacing.element,
    paddingTop: designTokens.layout.spacing.unit,
  },
  levelBadge: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  badgeGradient: {
    paddingHorizontal: designTokens.layout.spacing.element,
    paddingVertical: 8,
  },
  badgeText: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.white,
  },
  currencyRow: {
    flexDirection: 'row',
    gap: designTokens.layout.spacing.element,
  },
  currencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  currencyIcon: {
    fontSize: 20,
  },
  currencyText: {
    fontSize: designTokens.typography.sizes.body,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
  },
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: designTokens.layout.spacing.unit * 2,
  },
  avatarWrapper: {
    marginBottom: designTokens.layout.spacing.element,
  },
  catName: {
    fontSize: designTokens.typography.sizes.title,
    fontWeight: designTokens.typography.weights.bold,
    color: designTokens.colors.textPrimary,
  },
  metersContainer: {
    paddingHorizontal: designTokens.layout.spacing.unit,
    marginBottom: designTokens.layout.spacing.unit,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: designTokens.layout.spacing.element,
    gap: designTokens.layout.spacing.item,
    paddingBottom: designTokens.layout.safeAreaBottom + designTokens.layout.spacing.unit,
  },
});

