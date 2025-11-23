import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { CatProvider } from './src/context/CatContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CatProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </CatProvider>
    </GestureHandlerRootView>
  );
}

