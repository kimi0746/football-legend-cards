import React from 'react';
import { X } from 'lucide-react';
import { Card as CardType, RARITY_COLORS, RARITY_NAMES, POSITION_NAMES } from '../../data/types';
import { skills } from '../../data/skills';
import { players } from '../../data/players';

interface CardDetailProps {
  card: CardType;
  onClose: () => void;
}

export const CardDetail: React.FC<CardDetailProps> = ({ card, onClose }) => {
  const player = players.find(p => p.id === card.playerId);
  const cardSkills = card.skills
    .map(skillId => skills.find(s => s.id === skillId))
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div 
        className="relative w-full max-w-lg rounded-2xl overflow-hidden animate-bounce-in"
        style={{ 
          background: `linear-gradient(135deg, ${RARITY_COLORS[card.rarity]}33 0%, #1a1a2e 50%, #0f0f1a 100%)`,
          border: `2px solid ${RARITY_COLORS[card.rarity]}`,
          boxShadow: `0 0 60px ${RARITY_COLORS[card.rarity]}66`,
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>
        
        <div className="relative h-72">
          <img
            src={card.image}
            alt={card.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent" />
          
          <div className="absolute top-4 left-4 px-3 py-1 rounded-lg font-orbitron font-bold text-white"
            style={{ backgroundColor: RARITY_COLORS[card.rarity] }}
          >
            {RARITY_NAMES[card.rarity]}
          </div>
        </div>
        
        <div className="p-6">
          <h2 className="font-orbitron font-bold text-2xl text-white mb-2">
            {card.name}
          </h2>
          
          {player && (
            <div className="flex items-center gap-2 text-gray-400 mb-4">
              <span className="text-lg">{player.nationalityCode}</span>
              <span>•</span>
              <span>{POSITION_NAMES[card.position]}</span>
              <span>•</span>
              <span>{player.era}</span>
            </div>
          )}
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 rounded-lg bg-red-500/10 border border-red-500/30">
              <div className="text-red-400 text-2xl mb-1">⚔️</div>
              <div className="font-oswald text-2xl font-bold text-white">
                {card.stats.attack}
              </div>
              <div className="text-xs text-gray-400">攻击力</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
              <div className="text-blue-400 text-2xl mb-1">🛡️</div>
              <div className="font-oswald text-2xl font-bold text-white">
                {card.stats.defense}
              </div>
              <div className="text-xs text-gray-400">防御力</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
              <div className="text-yellow-400 text-2xl mb-1">⚡</div>
              <div className="font-oswald text-2xl font-bold text-white">
                {card.stats.speed}
              </div>
              <div className="text-xs text-gray-400">速度</div>
            </div>
          </div>
          
          <p className="text-gray-300 text-sm mb-4 leading-relaxed">
            {card.description}
          </p>
          
          {cardSkills.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-orbitron font-semibold text-gold text-sm">技能</h3>
              <div className="space-y-2">
                {cardSkills.map(skill => skill && (
                  <div
                    key={skill.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-gold/5 border border-gold/20"
                  >
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <div className="font-orbitron font-semibold text-white">
                        {skill.name}
                      </div>
                      <div className="text-sm text-gray-400">
                        {skill.description}
                      </div>
                      <div className="text-xs text-gold mt-1">
                        效果: {skill.effect}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardDetail;
