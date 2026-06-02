import React from 'react';
import { Card as CardType, RARITY_COLORS, RARITY_NAMES, POSITION_NAMES } from '../../data/types';
import { skills } from '../../data/skills';

interface CardProps {
  card: CardType;
  isSelected?: boolean;
  onClick?: () => void;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const getRarityBorderClass = (rarity: string): string => {
  switch (rarity) {
    case 'legendary':
      return 'card-border-legendary';
    case 'epic':
      return 'card-border-epic';
    case 'rare':
      return 'card-border-rare';
    default:
      return 'card-border-common';
  }
};

const getCardGradient = (rarity: string): string => {
  const color = RARITY_COLORS[rarity as keyof typeof RARITY_COLORS];
  return `linear-gradient(135deg, ${color}22 0%, transparent 50%, ${color}11 100%)`;
};

export const Card: React.FC<CardProps> = ({
  card,
  isSelected = false,
  onClick,
  showDetails = false,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-24 h-36',
    md: 'w-36 h-52',
    lg: 'w-44 h-64',
  };

  const cardSkills = card.skills
    .map(skillId => skills.find(s => s.id === skillId))
    .filter(Boolean);

  return (
    <div
      onClick={onClick}
      className={`
        relative ${sizeClasses[size]} rounded-xl overflow-hidden cursor-pointer
        transition-all duration-300 transform hover:scale-105
        ${getRarityBorderClass(card.rarity)}
        ${isSelected ? 'ring-4 ring-gold scale-105' : ''}
        ${onClick ? 'hover:shadow-2xl' : ''}
        ${className}
      `}
      style={{ background: getCardGradient(card.rarity) }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-dark/80" />
      
      <img
        src={card.image}
        alt={card.name}
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent opacity-90" />
      
      <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-bold text-white"
        style={{ backgroundColor: RARITY_COLORS[card.rarity] }}
      >
        {RARITY_NAMES[card.rarity]}
      </div>
      
      <div className="absolute top-2 right-2 text-sm">
        {card.position === 'forward' && '⚽'}
        {card.position === 'midfielder' && '🎯'}
        {card.position === 'defender' && '🛡️'}
        {card.position === 'goalkeeper' && '🧤'}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-2">
        <h3 className="font-orbitron font-bold text-white text-sm truncate mb-1">
          {card.name}
        </h3>
        
        <div className="flex items-center gap-2 text-xs text-gray-300 mb-1">
          <span className="flex items-center gap-0.5">
            <span className="text-red-400">⚔️</span>
            <span className="font-oswald font-bold">{card.stats.attack}</span>
          </span>
          <span className="flex items-center gap-0.5">
            <span className="text-blue-400">🛡️</span>
            <span className="font-oswald font-bold">{card.stats.defense}</span>
          </span>
          <span className="flex items-center gap-0.5">
            <span className="text-yellow-400">⚡</span>
            <span className="font-oswald font-bold">{card.stats.speed}</span>
          </span>
        </div>
        
        {showDetails && (
          <div className="mt-2">
            <p className="text-xs text-gray-400 line-clamp-2 mb-2">
              {card.description}
            </p>
            {cardSkills.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {cardSkills.map(skill => skill && (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-gold/20 rounded text-xs text-gold"
                  >
                    {skill.icon} {skill.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      
      {card.rarity === 'legendary' && (
        <div className="absolute inset-0 pointer-events-none animate-pulse-glow">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 via-transparent to-amber-400/10" />
        </div>
      )}
    </div>
  );
};

export default Card;
