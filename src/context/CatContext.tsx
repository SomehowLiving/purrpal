import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Cat {
  id: string;
  name: string;
  emoji: string;
  personality: string;
  level: number;
  hunger: number;
  happiness: number;
  style: number;
  coins: number;
  gems: number;
  expression: 'happy' | 'neutral' | 'sad';
  outfit: string[];
}

interface CatContextType {
  cat: Cat | null;
  setCat: (cat: Cat | null) => void;
  updateCat: (updates: Partial<Cat>) => void;
  ownedBundles: string[];
  addBundle: (bundleId: string) => void;
  isFirstLaunch: boolean;
  completeOnboarding: () => void;
}

const CatContext = createContext<CatContextType | undefined>(undefined);

export const CatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cat, setCat] = useState<Cat | null>(null);
  const [ownedBundles, setOwnedBundles] = useState<string[]>([]);
  const [isFirstLaunch, setIsFirstLaunch] = useState(true);

  const updateCat = (updates: Partial<Cat>) => {
    if (cat) {
      setCat({ ...cat, ...updates });
    }
  };

  const addBundle = (bundleId: string) => {
    if (!ownedBundles.includes(bundleId)) {
      setOwnedBundles([...ownedBundles, bundleId]);
    }
  };

  const completeOnboarding = () => {
    setIsFirstLaunch(false);
  };

  return (
    <CatContext.Provider
      value={{
        cat,
        setCat,
        updateCat,
        ownedBundles,
        addBundle,
        isFirstLaunch,
        completeOnboarding,
      }}
    >
      {children}
    </CatContext.Provider>
  );
};

export const useCat = () => {
  const context = useContext(CatContext);
  if (!context) {
    throw new Error('useCat must be used within CatProvider');
  }
  return context;
};

