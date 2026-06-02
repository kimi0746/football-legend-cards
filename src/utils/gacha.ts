import { Card, Rarity } from '../data/types';
import { allCards, getCardsByRarity } from '../data/cards';

const RARITY_WEIGHTS: Record<Rarity, number> = {
  common: 50,
  rare: 30,
  epic: 15,
  legendary: 5,
};

const totalWeight = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);

const getRandomRarity = (): Rarity => {
  let random = Math.random() * totalWeight;
  
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    random -= weight;
    if (random <= 0) {
      return rarity as Rarity;
    }
  }
  
  return 'common';
};

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const drawCard = (): Card => {
  const rarity = getRandomRarity();
  const cardsOfRarity = getCardsByRarity(rarity);
  const shuffled = shuffleArray(cardsOfRarity);
  return shuffled[0];
};

export const drawCards = (count: number): Card[] => {
  return Array.from({ length: count }, () => drawCard());
};

export const gacha = {
  single: () => {
    const card = drawCard();
    return {
      card,
      isNew: true,
    };
  },
  
  tenPull: () => {
    const cards = drawCards(10);
    const guaranteedRare = cards.some(c => c.rarity !== 'common') 
      ? cards 
      : cards.map((card, index) => {
          if (index === 9) {
            const rareCards = getCardsByRarity('rare');
            return rareCards[Math.floor(Math.random() * rareCards.length)];
          }
          return card;
        });
    
    return {
      cards: guaranteedRare,
      hasLegendary: guaranteedRare.some(c => c.rarity === 'legendary'),
      hasEpic: guaranteedRare.some(c => c.rarity === 'epic'),
    };
  },
};
