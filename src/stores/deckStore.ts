import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Card } from '../data/types';

interface Deck {
  id: string;
  name: string;
  cards: Card[];
  createdAt: number;
}

interface DeckStore {
  decks: Deck[];
  activeDeckId: string | null;
  createDeck: (name: string) => void;
  deleteDeck: (deckId: string) => void;
  addCardToDeck: (deckId: string, card: Card) => void;
  removeCardFromDeck: (deckId: string, cardId: string) => void;
  setActiveDeck: (deckId: string) => void;
  getActiveDeck: () => Deck | undefined;
  renameDeck: (deckId: string, name: string) => void;
}

export const useDeckStore = create<DeckStore>()(
  persist(
    (set, get) => ({
      decks: [],
      activeDeckId: null,
      
      createDeck: (name) => {
        const newDeck: Deck = {
          id: `deck-${Date.now()}`,
          name,
          cards: [],
          createdAt: Date.now(),
        };
        set((state) => ({
          decks: [...state.decks, newDeck],
          activeDeckId: state.activeDeckId || newDeck.id,
        }));
      },
      
      deleteDeck: (deckId) => set((state) => {
        const newDecks = state.decks.filter(d => d.id !== deckId);
        return {
          decks: newDecks,
          activeDeckId: state.activeDeckId === deckId 
            ? (newDecks[0]?.id || null) 
            : state.activeDeckId,
        };
      }),
      
      addCardToDeck: (deckId, card) => set((state) => ({
        decks: state.decks.map(deck => {
          if (deck.id === deckId && deck.cards.length < 5) {
            const existingCount = deck.cards.filter(c => c.id === card.id).length;
            if (existingCount < 2) {
              return { ...deck, cards: [...deck.cards, card] };
            }
          }
          return deck;
        }),
      })),
      
      removeCardFromDeck: (deckId, cardId) => set((state) => ({
        decks: state.decks.map(deck => {
          if (deck.id === deckId) {
            const index = deck.cards.findIndex(c => c.id === cardId);
            if (index !== -1) {
              const newCards = [...deck.cards];
              newCards.splice(index, 1);
              return { ...deck, cards: newCards };
            }
          }
          return deck;
        }),
      })),
      
      setActiveDeck: (deckId) => set({ activeDeckId: deckId }),
      
      getActiveDeck: () => {
        const state = get();
        return state.decks.find(d => d.id === state.activeDeckId);
      },
      
      renameDeck: (deckId, name) => set((state) => ({
        decks: state.decks.map(deck =>
          deck.id === deckId ? { ...deck, name } : deck
        ),
      })),
    }),
    {
      name: 'deck-storage',
    }
  )
);
