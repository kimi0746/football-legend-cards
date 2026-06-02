import React, { useState } from 'react';
import { Filter, RefreshCw } from 'lucide-react';
import { allCards } from '../data/cards';
import { CardGrid } from '../components/cards/CardGrid';
import { Button } from '../components/ui/Button';
import { useCardStore } from '../stores/cardStore';
import { useUserStore } from '../stores/userStore';
import { gacha } from '../utils/gacha';
import { Rarity, RARITY_NAMES } from '../data/types';

export const CollectionPage: React.FC = () => {
  const [filter, setFilter] = useState<Rarity | 'all'>('all');
  const [showGacha, setShowGacha] = useState(false);
  const { collectedCards, addCards } = useCardStore();
  const { recordCardCollected, stats, updateStats } = useUserStore();
  
  const filteredCards = filter === 'all' 
    ? collectedCards 
    : collectedCards.filter(card => card.rarity === filter);

  const handleSingleGacha = () => {
    const result = gacha.single();
    addCards([result.card]);
    recordCardCollected();
    if (result.card.rarity === 'legendary') {
      updateStats({ legendaryCards: stats.legendaryCards + 1 });
    }
  };

  const handleTenGacha = () => {
    const result = gacha.tenPull();
    addCards(result.cards);
    result.cards.forEach(() => recordCardCollected());
    if (result.hasLegendary) {
      updateStats({ legendaryCards: stats.legendaryCards + 1 });
    }
  };

  const rarityCounts = {
    all: collectedCards.length,
    legendary: collectedCards.filter(c => c.rarity === 'legendary').length,
    epic: collectedCards.filter(c => c.rarity === 'epic').length,
    rare: collectedCards.filter(c => c.rarity === 'rare').length,
    common: collectedCards.filter(c => c.rarity === 'common').length,
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-orbitron font-bold text-2xl text-white">
            卡牌收藏
          </h1>
          <Button 
            onClick={() => setShowGacha(!showGacha)}
            className="flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            抽卡
          </Button>
        </div>

        {showGacha && (
          <div className="glass-effect p-6 rounded-xl mb-8 animate-slide-up">
            <h2 className="font-orbitron font-semibold text-lg text-gold mb-4">
              🎰 抽卡系统
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleSingleGacha}
                className="p-4 rounded-lg bg-gradient-to-r from-gold/20 to-gold/10 border border-gold/30 hover:border-gold transition-all"
              >
                <div className="font-orbitron font-bold text-lg text-white mb-1">
                  单抽
                </div>
                <div className="text-sm text-gray-400">
                  消耗 100 金币
                </div>
              </button>
              <button
                onClick={handleTenGacha}
                className="p-4 rounded-lg bg-gradient-to-r from-purple-500/20 to-purple-500/10 border border-purple-500/30 hover:border-purple-500 transition-all"
              >
                <div className="font-orbitron font-bold text-lg text-white mb-1">
                  十连抽
                </div>
                <div className="text-sm text-gray-400">
                  保底稀有！消耗 900 金币
                </div>
              </button>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-gold/10 border border-gold/20">
              <div className="text-sm text-gold">
                💰 您的金币余额: 5,000
              </div>
            </div>
          </div>
        )}

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400 font-rajdhani">筛选:</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {(['all', 'legendary', 'epic', 'rare', 'common'] as const).map((rarity) => (
              <button
                key={rarity}
                onClick={() => setFilter(rarity)}
                className={`
                  px-4 py-2 rounded-lg font-rajdhani font-semibold transition-all
                  ${filter === rarity 
                    ? 'bg-gold text-primary-dark' 
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }
                `}
              >
                {rarity === 'all' ? '全部' : RARITY_NAMES[rarity]} 
                <span className="ml-2 opacity-60">
                  ({rarityCounts[rarity]})
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-gray-400 font-rajdhani">
            共 {filteredCards.length} 张卡牌
          </p>
        </div>

        {filteredCards.length > 0 ? (
          <CardGrid cards={filteredCards} columns={4} />
        ) : (
          <div className="glass-effect p-12 rounded-xl text-center">
            <div className="text-6xl mb-4">😢</div>
            <h3 className="font-orbitron font-bold text-xl text-white mb-2">
              还没有卡牌
            </h3>
            <p className="text-gray-400 mb-4">
              去抽卡系统抽取你的第一张卡牌吧！
            </p>
            <Button onClick={() => setShowGacha(true)}>
              前往抽卡
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
