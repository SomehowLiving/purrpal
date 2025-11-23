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

export interface Bundle {
  id: string;
  name: string;
  emoji: string;
  gradient: string[];
  price: string;
  rarity: 'Common' | 'Rare' | 'Epic';
  items: string[];
}

export interface FoodItem {
  id: string;
  emoji: string;
  name: string;
  quantity: number;
  locked: boolean;
  bundleId?: string;
}

export interface OutfitItem {
  id: string;
  emoji: string;
  name: string;
  category: string;
  locked: boolean;
  price?: number;
  bundleId?: string;
  equipped: boolean;
}

