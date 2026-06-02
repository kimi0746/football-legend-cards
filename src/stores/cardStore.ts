import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Card, Rarity } from '../data/types';
import { allCards } from '../data/cards';

interface CardStore {
  collectedCards: Card[];
  addCard: (card: Card) => void;
  addCards: (cards: Card[]) => void;
  removeCard: (cardId: string) => void;
  hasCard: (cardId: string) => boolean;
  getCardsByRarity: (rarity: Rarity) => Card[];
  getCardCount: () => number;
}

export const useCardStore = create<CardStore>()(
  persist(
    (set, get) => ({
      collectedCards: allCards.filter(card => card.rarity !== 'common'),
      
      addCard: (card) => set((state) => {
        if (state.collectedCards.some(c => c.id === card.id)) {
          return state;
        }
        return { collectedCards: [...state.collectedCards, card] };
      }),
      
      addCards: (cards) => set((state) => {
        const newCards = cards.filter(
          card => !state.collectedCards.some(c => c.id === card.id)
        );
        return { collectedCards: [...state.collectedCards, ...newCards] };
      }),
      
      removeCard: (cardId) => set((state) => ({
        collectedCards: state.collectedCards.filter(c => c.id !== cardId),
      })),
      
      hasCard: (cardId) => get().collectedCards.some(c => c.id === cardId),
      
      getCardsByRarity: (rarity) => {
        return get().collectedCards.filter(c => c.rarity === rarity);
      },
      
      getCardCount: () => get().collectedCards.length,
    }),
    {
      name: 'card-storage',
    }
  )
);
