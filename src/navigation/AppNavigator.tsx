import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { WelcomeScreen } from '../screens/Onboarding/WelcomeScreen';
import { BundleSelectionScreen } from '../screens/Onboarding/BundleSelectionScreen';
import { NameInputScreen } from '../screens/Onboarding/NameInputScreen';
import { CatRoomScreen } from '../screens/Main/CatRoomScreen';
import { FoodInventoryScreen } from '../screens/Food/FoodInventoryScreen';
import { DressUpScreen } from '../screens/DressUp/DressUpScreen';
import { BundleStoreScreen } from '../screens/Store/BundleStoreScreen';
import { useCat } from '../context/CatContext';

export type RootStackParamList = {
  Welcome: undefined;
  BundleSelection: undefined;
  NameInput: { bundleId: string; catEmoji: string };
  CatRoom: undefined;
  FoodInventory: undefined;
  DressUp: undefined;
  BundleStore: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { cat, isFirstLaunch, setCat, updateCat, addBundle, completeOnboarding } = useCat();

  const handleStart = () => {
    // Navigate to bundle selection
  };

  const handleBundleSelect = (bundleId: string) => {
    const bundleEmojis: Record<string, string> = {
      tabby: '🐈',
      siamese: '🐱',
      maine: '🦁',
    };
    // Navigation handled by stack navigator
  };

  const handleNameConfirm = (name: string, personality: string, bundleId: string, emoji: string) => {
    const newCat: typeof cat = {
      id: Date.now().toString(),
      name,
      emoji,
      personality,
      level: 1,
      hunger: 100,
      happiness: 100,
      style: 0,
      coins: 100,
      gems: 0,
      expression: 'happy',
      outfit: [],
    };
    setCat(newCat);
    completeOnboarding();
  };

  const handleFeed = (foodId: string) => {
    if (cat) {
      updateCat({
        hunger: Math.min(100, cat.hunger + 10),
        happiness: Math.min(100, cat.happiness + 5),
      });
    }
  };

  const handleEquip = (itemId: string) => {
    if (cat) {
      const itemEmojis: Record<string, string> = {
        hat1: '🎩',
        hat2: '🧢',
        glasses1: '👓',
        glasses2: '🕶️',
        collar1: '🎀',
        collar2: '💎',
      };
      const emoji = itemEmojis[itemId];
      if (emoji && !cat.outfit.includes(emoji)) {
        updateCat({
          outfit: [...cat.outfit, emoji],
          style: cat.style + 10,
        });
      }
    }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={cat && !isFirstLaunch ? 'CatRoom' : 'Welcome'}
        screenOptions={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
          transitionSpec: {
            open: {
              animation: 'timing',
              config: {
                duration: 300,
              },
            },
            close: {
              animation: 'timing',
              config: {
                duration: 300,
              },
            },
          },
        }}
      >
        <Stack.Screen name="Welcome">
          {(props) => (
            <WelcomeScreen
              {...props}
              onStart={() => props.navigation.navigate('BundleSelection')}
              onSkip={() => props.navigation.navigate('BundleSelection')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="BundleSelection">
          {(props) => (
            <BundleSelectionScreen
              {...props}
              onSelect={(bundleId) => {
                const bundleEmojis: Record<string, string> = {
                  tabby: '🐈',
                  siamese: '🐱',
                  maine: '🦁',
                };
                props.navigation.navigate('NameInput', {
                  bundleId,
                  catEmoji: bundleEmojis[bundleId] || '🐱',
                });
              }}
              onBack={() => props.navigation.goBack()}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="NameInput">
          {(props) => (
            <NameInputScreen
              {...props}
              catEmoji={props.route.params.catEmoji}
              onConfirm={(name, personality) => {
                handleNameConfirm(
                  name,
                  personality,
                  props.route.params.bundleId,
                  props.route.params.catEmoji
                );
                props.navigation.replace('CatRoom');
              }}
              onBack={() => props.navigation.goBack()}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="CatRoom">
          {(props) => (
            <CatRoomScreen
              {...props}
              cat={cat || {
                id: '1',
                name: 'Mochi',
                emoji: '🐱',
                personality: 'Playful',
                level: 1,
                hunger: 100,
                happiness: 100,
                style: 0,
                coins: 100,
                gems: 0,
                expression: 'happy',
                outfit: [],
              }}
              onFeed={() => props.navigation.navigate('FoodInventory')}
              onDressUp={() => props.navigation.navigate('DressUp')}
              onPlay={() => {
                // TODO: Navigate to play screen
              }}
              onShop={() => props.navigation.navigate('BundleStore')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="FoodInventory">
          {(props) => (
            <FoodInventoryScreen
              {...props}
              hunger={cat?.hunger || 100}
              onFeed={(foodId) => {
                handleFeed(foodId);
                props.navigation.goBack();
              }}
              onBack={() => props.navigation.goBack()}
              onStore={() => props.navigation.navigate('BundleStore')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="DressUp">
          {(props) => (
            <DressUpScreen
              {...props}
              cat={cat || {
                emoji: '🐱',
                expression: 'happy',
                outfit: [],
              }}
              onEquip={(itemId) => {
                handleEquip(itemId);
              }}
              onBack={() => props.navigation.goBack()}
              onStore={() => props.navigation.navigate('BundleStore')}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="BundleStore">
          {(props) => (
            <BundleStoreScreen
              {...props}
              onPurchase={(bundleId) => {
                addBundle(bundleId);
                props.navigation.goBack();
              }}
              onBack={() => props.navigation.goBack()}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

