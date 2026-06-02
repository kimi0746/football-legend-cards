import React from 'react';
import { Card as CardType } from '../../data/types';
import { Card } from '../cards/Card';

interface PlayerHandProps {
  cards: CardType[];
  isCurrentPlayer: boolean;
  onCardSelect?: (card: CardType) => void;
  selectedCard?: CardType | null;
}

export const PlayerHand: React.FC<PlayerHandProps> = ({
  cards,
  isCurrentPlayer,
  onCardSelect,
  selectedCard,
}) => {
  if (!isCurrentPlayer) {
    return (
      <div className="flex items-center justify-center gap-2 p-4">
        <div className="text-gray-500 font-orbitron">等待对手回合...</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="text-center mb-3">
        <span className="inline-block px-4 py-1 rounded-full bg-gold/20 text-gold font-orbitron text-sm">
          ⚡ 你的回合 - 选择一张卡牌出战
        </span>
      </div>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Card
              card={card}
              size="md"
              isSelected={selectedCard?.id === card.id}
              onClick={() => onCardSelect?.(card)}
            />
          </div>
        ))}
        {cards.length === 0 && (
          <div className="text-gray-500 font-orbitron py-8">
            没有手牌了
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerHand;
