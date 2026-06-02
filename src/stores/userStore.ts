import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserStats {
  totalBattles: number;
  wins: number;
  losses: number;
  cardsCollected: number;
  legendaryCards: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: number;
}

interface UserStore {
  username: string;
  isLoggedIn: boolean;
  stats: UserStats;
  achievements: Achievement[];
  
  setUsername: (name: string) => void;
  login: () => void;
  logout: () => void;
  updateStats: (stats: Partial<UserStats>) => void;
  recordBattle: (won: boolean) => void;
  recordCardCollected: () => void;
  unlockAchievement: (achievementId: string) => void;
  checkAchievements: () => void;
}

const initialAchievements: Achievement[] = [
  { id: 'first-card', name: '收藏家', description: '收集第一张卡牌', unlocked: false },
  { id: 'first-win', name: '初战告捷', description: '赢得第一场对战', unlocked: false },
  { id: 'legendary', name: '传奇收集者', description: '获得第一张传奇卡牌', unlocked: false },
  { id: 'win-streak-3', name: '三连胜', description: '连续赢得3场对战', unlocked: false },
  { id: 'collector-10', name: '收藏达人', description: '收集10张卡牌', unlocked: false },
  { id: 'battle-master', name: '对战大师', description: '赢得50场对战', unlocked: false },
];

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      username: '球迷',
      isLoggedIn: true,
      stats: {
        totalBattles: 0,
        wins: 0,
        losses: 0,
        cardsCollected: 0,
        legendaryCards: 0,
      },
      achievements: initialAchievements,
      
      setUsername: (name) => set({ username: name }),
      
      login: () => set({ isLoggedIn: true }),
      
      logout: () => set({ isLoggedIn: false }),
      
      updateStats: (newStats) => set((state) => ({
        stats: { ...state.stats, ...newStats },
      })),
      
      recordBattle: (won) => set((state) => {
        const newStats = {
          ...state.stats,
          totalBattles: state.stats.totalBattles + 1,
          wins: state.stats.wins + (won ? 1 : 0),
          losses: state.stats.losses + (won ? 0 : 1),
        };
        return { stats: newStats };
      }),
      
      recordCardCollected: () => set((state) => ({
        stats: {
          ...state.stats,
          cardsCollected: state.stats.cardsCollected + 1,
        },
      })),
      
      unlockAchievement: (achievementId) => set((state) => ({
        achievements: state.achievements.map(a =>
          a.id === achievementId && !a.unlocked
            ? { ...a, unlocked: true, unlockedAt: Date.now() }
            : a
        ),
      })),
      
      checkAchievements: () => {
        const state = get();
        
        if (state.stats.cardsCollected >= 1) {
          get().unlockAchievement('first-card');
        }
        if (state.stats.wins >= 1) {
          get().unlockAchievement('first-win');
        }
        if (state.stats.legendaryCards >= 1) {
          get().unlockAchievement('legendary');
        }
        if (state.stats.cardsCollected >= 10) {
          get().unlockAchievement('collector-10');
        }
        if (state.stats.wins >= 50) {
          get().unlockAchievement('battle-master');
        }
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
