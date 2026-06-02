import React, { useState } from 'react';
import { Card as CardType } from '../../data/types';
import { Card } from './Card';
import { CardDetail } from './CardDetail';

interface CardGridProps {
  cards: CardType[];
  columns?: number;
  onCardClick?: (card: CardType) => void;
}

export const CardGrid: React.FC<CardGridProps> = ({
  cards,
  columns = 4,
  onCardClick,
}) => {
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);

  const handleCardClick = (card: CardType) => {
    if (onCardClick) {
      onCardClick(card);
    } else {
      setSelectedCard(card);
    }
  };

  return (
    <>
      <div className="grid gap-4"
        style={{ 
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <Card
              card={card}
              onClick={() => handleCardClick(card)}
              showDetails
              size="md"
            />
          </div>
        ))}
      </div>

      {selectedCard && (
        <CardDetail
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </>
  );
};

export default CardGrid;
