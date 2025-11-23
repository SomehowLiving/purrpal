# PurrPal Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on your device:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Or scan the QR code with Expo Go app

## Project Structure

```
purrpal/
├── App.tsx                 # Main app entry point
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── CardSelect.tsx
│   │   ├── GradientButton.tsx
│   │   ├── StatusMeters.tsx
│   │   └── CatAvatar.tsx
│   ├── screens/            # Screen components
│   │   ├── Onboarding/
│   │   │   ├── WelcomeScreen.tsx
│   │   │   ├── BundleSelectionScreen.tsx
│   │   │   └── NameInputScreen.tsx
│   │   ├── Main/
│   │   │   └── CatRoomScreen.tsx
│   │   ├── Food/
│   │   │   └── FoodInventoryScreen.tsx
│   │   ├── DressUp/
│   │   │   └── DressUpScreen.tsx
│   │   └── Store/
│   │       └── BundleStoreScreen.tsx
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── context/
│   │   └── CatContext.tsx
│   ├── theme/
│   │   └── designTokens.ts
│   └── types/
│       └── index.ts
├── package.json
├── tsconfig.json
└── app.json
```

## Key Features Implemented

✅ **Design System**
- Warm peach-to-cream gradient backgrounds
- Rounded corners (8px minimum)
- 48px touch targets
- Spring-based animations
- Haptic feedback

✅ **Core Components**
- CardSelect: Interactive card with tap animations
- GradientButton: Primary/secondary buttons with haptics
- StatusMeters: Animated progress bars for hunger/happiness/style
- CatAvatar: Animated cat with blink, tail wag, head tilt

✅ **Screens**
- Onboarding flow (Welcome → Bundle Selection → Name Input)
- Main Cat Room with status meters and action grid
- Food Inventory with filtering
- Dress Up with category tabs
- Bundle Store with featured carousel

✅ **Animations**
- Spring physics for interactions
- Blink animation on cat avatar
- Scale animations on button press
- Smooth page transitions

## Design Tokens

All design values are centralized in `src/theme/designTokens.ts`:
- Colors (gradients, text, borders)
- Layout (spacing, border radius, shadows)
- Typography (sizes, weights, families)
- Animations (spring configs, durations)

## State Management

Cat state is managed via React Context (`CatContext`):
- Current cat data
- Owned bundles
- Onboarding status
- Update functions

## Next Steps (Optional Enhancements)

- [ ] Add particle effects for sparkles
- [ ] Implement play/minigames screen
- [ ] Add daily rewards system
- [ ] Implement bundle redemption codes
- [ ] Add sound effects
- [ ] Implement save/load functionality
- [ ] Add more outfit categories
- [ ] Implement level progression system

## Troubleshooting

**Haptic feedback not working?**
- Haptic feedback is wrapped in try-catch, so it won't crash if unavailable
- Works best on physical devices

**Animations not smooth?**
- Ensure `react-native-reanimated` is properly installed
- Check that babel plugin is configured

**Navigation issues?**
- All screens are registered in `AppNavigator.tsx`
- Initial route is determined by onboarding status

