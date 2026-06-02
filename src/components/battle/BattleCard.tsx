import React from 'react';
import { Card as CardType, RARITY_COLORS } from '../../data/types';
import { Card } from '../cards/Card';

interface BattleCardProps {
  card: CardType;
  isPlayer: boolean;
  isAttacking?: boolean;
  isDefending?: boolean;
  onClick?: () => void;
}

export const BattleCard: React.FC<BattleCardProps> = ({
  card,
  isPlayer,
  isAttacking = false,
  isDefending = false,
  onClick,
}) => {
  return (
    <div
      className={`
        transition-all duration-300
        ${isAttacking ? 'animate-shake' : ''}
        ${isDefending ? 'opacity-80' : ''}
      `}
    >
      <div className="relative">
        <Card card={card} size="sm" />
        
        {isAttacking && (
          <div 
            className="absolute -inset-2 rounded-xl border-4 border-red-500 animate-pulse"
          >
            <div className="absolute inset-0 bg-red-500/20 rounded-xl animate-ping" />
          </div>
        )}
        
        <div 
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded font-oswald font-bold text-xs text-white"
          style={{ backgroundColor: RARITY_COLORS[card.rarity] }}
        >
          ATK: {card.stats.attack}
        </div>
      </div>
    </div>
  );
};

export default BattleCard;
