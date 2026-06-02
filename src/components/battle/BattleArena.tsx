import React from 'react';
import { Card } from '../../data/types';
import { BattleCard } from './BattleCard';
import { HealthBar } from './HealthBar';
import { PlayerHand } from './PlayerHand';
import { useBattleStore } from '../../stores/battleStore';

interface BattleArenaProps {
  onPlayCard: (card: Card) => void;
}

export const BattleArena: React.FC<BattleArenaProps> = ({ onPlayCard }) => {
  const {
    phase,
    playerHealth,
    opponentHealth,
    playerHand,
    opponentHand,
    playerField,
    opponentField,
    currentTurn,
    selectedCard,
    turnCount,
    selectCard,
    getMaxHealth,
  } = useBattleStore();

  if (phase !== 'battle' && phase !== 'ready') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-field-dark via-field to-field-dark p-4">
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="glass-effect p-4 rounded-xl">
          <HealthBar 
            current={opponentHealth} 
            max={getMaxHealth()} 
            isPlayer={false} 
          />
        </div>

        <div className="glass-effect p-6 rounded-xl">
          <div className="text-center mb-4">
            <span className="font-orbitron text-white text-sm">
              对手场上 ({opponentField.length})
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap min-h-[80px]">
            {opponentField.map((card, index) => (
              <BattleCard
                key={`opponent-${card.id}-${index}`}
                card={card}
                isPlayer={false}
              />
            ))}
            {opponentField.length === 0 && (
              <div className="text-gray-500 font-orbitron text-sm">
                等待出牌...
              </div>
            )}
          </div>
        </div>

        <div className="text-center">
          <div className="inline-block px-6 py-2 rounded-full bg-primary/80 text-gold font-orbitron">
            第 {turnCount} 回合
          </div>
        </div>

        <div className="glass-effect p-6 rounded-xl">
          <div className="text-center mb-4">
            <span className="font-orbitron text-white text-sm">
              你的场上 ({playerField.length})
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap min-h-[80px]">
            {playerField.map((card, index) => (
              <BattleCard
                key={`player-${card.id}-${index}`}
                card={card}
                isPlayer={true}
              />
            ))}
            {playerField.length === 0 && (
              <div className="text-gray-500 font-orbitron text-sm">
                等待出牌...
              </div>
            )}
          </div>
        </div>

        <div className="glass-effect p-4 rounded-xl">
          <HealthBar 
            current={playerHealth} 
            max={getMaxHealth()} 
            isPlayer={true} 
          />
        </div>

        <PlayerHand
          cards={playerHand}
          isCurrentPlayer={currentTurn === 'player'}
          onCardSelect={(card) => {
            selectCard(card);
            onPlayCard(card);
          }}
          selectedCard={selectedCard}
        />
      </div>
    </div>
  );
};

export default BattleArena;
