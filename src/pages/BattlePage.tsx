import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swords, Bot, Users, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useBattleStore } from '../stores/battleStore';
import { useDeckStore } from '../stores/deckStore';
import { useUserStore } from '../stores/userStore';
import { allCards } from '../data/cards';

export const BattlePage: React.FC = () => {
  const navigate = useNavigate();
  const [isMatching, setIsMatching] = useState(false);
  const { setPhase, initializeBattle } = useBattleStore();
  const { decks, activeDeckId } = useDeckStore();
  const { recordBattle } = useUserStore();

  const activeDeck = decks.find(d => d.id === activeDeckId);

  const handleStartBattle = async (mode: 'ai' | 'online') => {
    setIsMatching(true);
    setPhase('matching');

    await new Promise(resolve => setTimeout(resolve, 2000));

    const playerDeck = activeDeck?.cards.length === 5 
      ? activeDeck.cards 
      : allCards.filter(c => c.rarity !== 'common').slice(0, 5);
    
    const opponentDeck = allCards
      .filter(c => c.rarity !== 'common')
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);

    initializeBattle(playerDeck, opponentDeck);
    setPhase('battle');
    navigate('/battle/scene');
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-orbitron font-bold text-2xl text-white text-center mb-8">
          对战大厅
        </h1>

        {isMatching ? (
          <div className="glass-effect p-12 rounded-xl text-center">
            <Loader2 className="w-16 h-16 text-gold mx-auto mb-4 animate-spin" />
            <h2 className="font-orbitron font-bold text-xl text-white mb-2">
              匹配中...
            </h2>
            <p className="text-gray-400">
              正在为你寻找合适的对手
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => handleStartBattle('ai')}
              className="glass-effect p-8 rounded-xl text-left group hover:border-gold/50 transition-all"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Bot className="w-8 h-8 text-gold" />
              </div>
              <h2 className="font-orbitron font-bold text-xl text-white mb-2">
                AI 对战
              </h2>
              <p className="text-gray-400 text-sm mb-4">
                与智能AI对手进行对战，磨练你的战术技巧。AI会根据你的卡组实力自动调整难度。
              </p>
              <div className="inline-flex items-center gap-2 text-gold font-orbitron text-sm">
                <Swords className="w-4 h-4" />
                开始对战
              </div>
            </button>

            <button
              onClick={() => handleStartBattle('online')}
              className="glass-effect p-8 rounded-xl text-left group hover:border-blue-500/50 transition-all"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="font-orbitron font-bold text-xl text-white mb-2">
                快速匹配
              </h2>
              <p className="text-gray-400 text-sm mb-4">
                与在线玩家进行对战，体验真实的竞技乐趣。系统会自动匹配实力相当的对手。
              </p>
              <div className="inline-flex items-center gap-2 text-blue-400 font-orbitron text-sm">
                <Users className="w-4 h-4" />
                即将推出
              </div>
            </button>
          </div>
        )}

        <div className="mt-12">
          <h2 className="font-orbitron font-bold text-lg text-white mb-4">
            当前卡组
          </h2>
          {activeDeck && activeDeck.cards.length === 5 ? (
            <div className="glass-effect p-4 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="font-rajdhani font-semibold text-white">
                  {activeDeck.name}
                </span>
                <span className="text-xs text-gold">准备就绪</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {activeDeck.cards.map((card, index) => (
                  <div key={index} className="aspect-[3/4] rounded overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-effect p-6 rounded-xl text-center">
              <p className="text-gray-400 mb-4">
                {activeDeck 
                  ? `卡组卡牌不足 (${activeDeck.cards.length}/5)，请添加更多卡牌`
                  : '请先在卡组构建中创建一个卡组'
                }
              </p>
              <Button variant="outline" onClick={() => navigate('/deck')}>
                前往构建卡组
              </Button>
            </div>
          )}
        </div>

        <div className="mt-12">
          <h2 className="font-orbitron font-bold text-lg text-white mb-4">
            对战规则
          </h2>
          <div className="glass-effect p-4 rounded-xl space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-gold font-bold">1.</span>
              <p className="text-gray-300 text-sm">
                每位玩家初始拥有 <strong className="text-white">100 点生命值</strong>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-gold font-bold">2.</span>
              <p className="text-gray-300 text-sm">
                回合开始时，每位玩家从卡组中抽取 <strong className="text-white">1 张卡牌</strong>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-gold font-bold">3.</span>
              <p className="text-gray-300 text-sm">
                点击手牌将其派出到场上，卡牌会自动<strong className="text-white">攻击对手</strong>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-gold font-bold">4.</span>
              <p className="text-gray-300 text-sm">
                攻击伤害 = (攻击方攻击力 - 防御方防御力) × 0.5，<strong className="text-white">最低为1点</strong>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-gold font-bold">5.</span>
              <p className="text-gray-300 text-sm">
                当一方生命值降至 <strong className="text-red-400">0 点</strong>时，对战结束
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattlePage;
