export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type Position = 'forward' | 'midfielder' | 'defender' | 'goalkeeper';

export interface CardStats {
  attack: number;
  defense: number;
  speed: number;
}

export interface Card {
  id: string;
  name: string;
  playerId: string;
  rarity: Rarity;
  position: Position;
  stats: CardStats;
  skills: string[];
  image: string;
  description: string;
}

export const RARITY_COLORS: Record<Rarity, string> = {
  common: '#6b7280',
  rare: '#3b82f6',
  epic: '#a855f7',
  legendary: '#f59e0b',
};

export const RARITY_NAMES: Record<Rarity, string> = {
  common: '普通',
  rare: '稀有',
  epic: '史诗',
  legendary: '传奇',
};

export const POSITION_NAMES: Record<Position, string> = {
  forward: '前锋',
  midfielder: '中场',
  defender: '后卫',
  goalkeeper: '守门员',
};
