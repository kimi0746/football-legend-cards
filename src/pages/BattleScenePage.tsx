import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Home, RotateCcw, Swords } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useBattleStore } from '../stores/battleStore';
import { useUserStore } from '../stores/userStore';

export const BattleScenePage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    phase, 
    playerHealth, 
    opponentHealth, 
    playerHand,
    opponentHand,
    playerField,
    opponentField,
    currentTurn,
    battleLog,
    selectedCard,
    isPlayerWinner,
    turnCount,
    playCard,
    resetBattle
  } = useBattleStore();
  const { recordBattle } = useUserStore();

  useEffect(() => {
    if (phase === 'finished' && isPlayerWinner !== null) {
      recordBattle(isPlayerWinner);
    }
  }, [phase, isPlayerWinner, recordBattle]);

  const handlePlayCard = (card: typeof selectedCard) => {
    if (card && currentTurn === 'player') {
      playCard(card);
    }
  };

  const handleGoHome = () => {
    resetBattle();
    navigate('/');
  };

  const handlePlayAgain = () => {
    resetBattle();
    navigate('/battle');
  };

  if (phase === 'finished') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-dark via-primary to-primary-dark flex items-center justify-center p-4">
        <div className="glass-effect p-8 rounded-2xl text-center max-w-md w-full animate-bounce-in">
          <div className={`text-8xl mb-6 ${isPlayerWinner ? 'animate-float' : ''}`}>
            {isPlayerWinner ? '🏆' : '😢'}
          </div>
          <h1 className={`font-orbitron font-bold text-4xl mb-4 ${isPlayerWinner ? 'text-gradient-gold' : 'text-white'}`}>
            {isPlayerWinner ? '胜利!' : '失败'}
          </h1>
          <p className="text-gray-400 mb-6">
            {isPlayerWinner 
              ? '恭喜你击败了对手！继续加油！' 
              : '不要气馁，下次一定能赢！'}
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-white/5">
              <div className="text-sm text-gray-400 mb-1">你的生命值</div>
              <div className="font-oswald text-2xl font-bold text-green-400">
                {playerHealth}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-white/5">
              <div className="text-sm text-gray-400 mb-1">对手生命值</div>
              <div className="font-oswald text-2xl font-bold text-red-400">
                {opponentHealth}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Button onClick={handlePlayAgain} className="w-full flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" />
              再来一局
            </Button>
            <Button variant="outline" onClick={handleGoHome} className="w-full flex items-center justify-center gap-2">
              <Home className="w-4 h-4" />
              返回首页
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-field-dark via-field to-field-dark">
      <div className="max-w-6xl mx-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="glass-effect px-4 py-2 rounded-lg">
            <span className="font-orbitron text-white text-sm">
              第 {turnCount} 回合
            </span>
          </div>
          <div className={`px-4 py-2 rounded-lg font-orbitron text-sm ${
            currentTurn === 'player' 
              ? 'bg-gold/20 text-gold' 
              : 'bg-red-500/20 text-red-400'
          }`}>
            {currentTurn === 'player' ? '⚡ 你的回合' : '🤖 对手回合'}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3">
            <div className="space-y-4">
              <div className="glass-effect p-4 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-400 font-semibold">对手</span>
                  <span className="font-oswald text-xl text-white">{opponentHealth}/100</span>
                </div>
                <div className="stat-bar h-3">
                  <div 
                    className="stat-bar-fill bg-gradient-to-r from-red-500 to-red-400 h-full"
                    style={{ width: `${opponentHealth}%` }}
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-gray-400 text-sm">
                    场上 ({opponentField.length})
                  </span>
                  <div className="flex items-center justify-center gap-2 mt-2 min-h-[80px]">
                    {opponentField.map((card, i) => (
                      <div key={i} className="w-20 h-28 rounded overflow-hidden shadow-lg">
                        <img src={card.image} alt={card.name} className="w-full h-full object-cover opacity-80" />
                      </div>
                    ))}
                    {opponentField.length === 0 && (
                      <span className="text-gray-500">等待出牌...</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="glass-effect p-4 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-green-400 font-semibold">你</span>
                  <span className="font-oswald text-xl text-white">{playerHealth}/100</span>
                </div>
                <div className="stat-bar h-3">
                  <div 
                    className="stat-bar-fill bg-gradient-to-r from-green-500 to-green-400 h-full"
                    style={{ width: `${playerHealth}%` }}
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-gray-400 text-sm">
                    场上 ({playerField.length})
                  </span>
                  <div className="flex items-center justify-center gap-2 mt-2 min-h-[80px]">
                    {playerField.map((card, i) => (
                      <div key={i} className="w-20 h-28 rounded overflow-hidden shadow-lg">
                        <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {playerField.length === 0 && (
                      <span className="text-gray-500">等待出牌...</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="glass-effect p-4 rounded-xl">
              <h3 className="font-orbitron text-sm text-gray-400 mb-3">
                对战记录
              </h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {battleLog.map((log, i) => (
                  <div key={i} className="text-xs text-gray-300 p-2 rounded bg-white/5">
                    <span className="text-gold">[{log.turn}]</span> {log.action}
                  </div>
                ))}
                {battleLog.length === 0 && (
                  <div className="text-gray-500 text-sm text-center py-4">
                    开始对战...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-center mb-3">
            <span className="font-orbitron text-white text-sm">
              手牌 ({playerHand.length})
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {playerHand.map((card, index) => (
              <div
                key={card.id}
                onClick={() => currentTurn === 'player' && handlePlayCard(card)}
                className={`
                  cursor-pointer transition-all duration-300
                  ${currentTurn === 'player' 
                    ? 'hover:scale-110 hover:-translate-y-4' 
                    : 'opacity-50 cursor-not-allowed'
                  }
                `}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-28 h-40 rounded-lg shadow-xl object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                    <div className="text-xs font-orbitron text-white truncate">
                      {card.name}
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-red-400">⚔️ {card.stats.attack}</span>
                      <span className="text-blue-400">🛡️ {card.stats.defense}</span>
                    </div>
                  </div>
                  {currentTurn === 'player' && (
                    <div className="absolute inset-0 border-2 border-gold rounded-lg opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-gold text-primary-dark px-2 py-1 rounded text-xs font-bold">
                        点击出牌
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {playerHand.length === 0 && (
              <div className="text-gray-500 py-8 font-orbitron">
                没有手牌了
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattleScenePage;
