import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swords, Zap, Users, Trophy } from 'lucide-react';
import { allCards } from '../data/cards';
import { Card } from '../components/cards/Card';
import { Button } from '../components/ui/Button';
import { useCardStore } from '../stores/cardStore';
import { useUserStore } from '../stores/userStore';

export const HomePage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { collectedCards } = useCardStore();
  const { stats } = useUserStore();
  
  const legendaryCards = allCards.filter(card => card.rarity === 'legendary');
  const featuredCards = legendaryCards.slice(0, 5);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [featuredCards.length]);

  return (
    <div className="min-h-screen pb-24">
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={featuredCards[currentIndex]?.image}
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <div className="animate-float">
            <h1 className="font-orbitron font-black text-5xl md:text-7xl text-gradient-gold mb-4">
              足球传奇
            </h1>
          </div>
          <p className="font-rajdhani text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
            收集传奇球星卡牌，组建你的梦之队，在绿茵场上书写属于你的传奇
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center">
            <Link to="/battle">
              <Button size="lg" className="flex items-center gap-2">
                <Swords className="w-5 h-5" />
                开始对战
              </Button>
            </Link>
            <Link to="/collection">
              <Button size="lg" variant="outline" className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                收集卡牌
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {featuredCards.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-gold w-6' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="glass-effect p-4 rounded-xl text-center">
            <Trophy className="w-8 h-8 text-gold mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {stats.wins}
            </div>
            <div className="text-sm text-gray-400">胜利场次</div>
          </div>
          <div className="glass-effect p-4 rounded-xl text-center">
            <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {collectedCards.length}
            </div>
            <div className="text-sm text-gray-400">收集卡牌</div>
          </div>
          <div className="glass-effect p-4 rounded-xl text-center">
            <Zap className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {legendaryCards.length}
            </div>
            <div className="text-sm text-gray-400">传奇卡牌</div>
          </div>
          <div className="glass-effect p-4 rounded-xl text-center">
            <Swords className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {stats.totalBattles}
            </div>
            <div className="text-sm text-gray-400">总对战数</div>
          </div>
        </div>

        <h2 className="font-orbitron font-bold text-2xl text-white mb-6">
          🏆 传奇球星
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {legendaryCards.map((card, index) => (
            <div
              key={card.id}
              className="flex-shrink-0 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card card={card} size="lg" />
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="font-orbitron font-bold text-2xl text-white mb-6">
          🎮 快速开始
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/battle" className="block">
            <div className="glass-effect p-6 rounded-xl hover:border-gold/50 transition-all group">
              <Swords className="w-12 h-12 text-gold mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-orbitron font-bold text-lg text-white mb-2">
                AI 对战
              </h3>
              <p className="text-gray-400 text-sm">
                与 AI 对手进行对战，磨练你的战术技巧
              </p>
            </div>
          </Link>
          <Link to="/collection" className="block">
            <div className="glass-effect p-6 rounded-xl hover:border-blue-500/50 transition-all group">
              <Users className="w-12 h-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-orbitron font-bold text-lg text-white mb-2">
                抽卡收藏
              </h3>
              <p className="text-gray-400 text-sm">
                抽取新的传奇球星卡牌，扩充你的收藏
              </p>
            </div>
          </Link>
          <Link to="/deck" className="block">
            <div className="glass-effect p-6 rounded-xl hover:border-purple-500/50 transition-all group">
              <Zap className="w-12 h-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-orbitron font-bold text-lg text-white mb-2">
                构建卡组
              </h3>
              <p className="text-gray-400 text-sm">
                创建和编辑你的卡组，为对战做好准备
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
