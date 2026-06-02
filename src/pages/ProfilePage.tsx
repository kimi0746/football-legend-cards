import React from 'react';
import { Trophy, Users, Swords, Medal, Settings } from 'lucide-react';
import { useUserStore } from '../stores/userStore';
import { useCardStore } from '../stores/cardStore';
import { RARITY_COLORS } from '../data/types';

export const ProfilePage: React.FC = () => {
  const { username, stats, achievements } = useUserStore();
  const { collectedCards } = useCardStore();

  const winRate = stats.totalBattles > 0 
    ? Math.round((stats.wins / stats.totalBattles) * 100) 
    : 0;

  const unlockedAchievements = achievements.filter(a => a.unlocked);

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="glass-effect p-6 rounded-xl mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center border-4 border-gold shadow-lg shadow-gold/30">
              <span className="text-4xl">⚽</span>
            </div>
            <div>
              <h1 className="font-orbitron font-bold text-2xl text-white">
                {username}
              </h1>
              <p className="text-gray-400 text-sm">足球传奇收藏家</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-0.5 rounded bg-gold/20 text-gold text-xs font-semibold">
                  Lv.{Math.floor(stats.wins / 10) + 1}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="glass-effect p-4 rounded-xl text-center">
            <Swords className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {stats.totalBattles}
            </div>
            <div className="text-xs text-gray-400">总对战数</div>
          </div>
          <div className="glass-effect p-4 rounded-xl text-center">
            <Trophy className="w-8 h-8 text-gold mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {stats.wins}
            </div>
            <div className="text-xs text-gray-400">胜利场次</div>
          </div>
          <div className="glass-effect p-4 rounded-xl text-center">
            <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {collectedCards.length}
            </div>
            <div className="text-xs text-gray-400">收集卡牌</div>
          </div>
          <div className="glass-effect p-4 rounded-xl text-center">
            <Medal className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <div className="font-oswald text-3xl font-bold text-white">
              {winRate}%
            </div>
            <div className="text-xs text-gray-400">胜率</div>
          </div>
        </div>

        <div className="glass-effect p-6 rounded-xl mb-6">
          <h2 className="font-orbitron font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-gold" />
            收集统计
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: `${RARITY_COLORS.legendary}22` }}
              >
                <span className="text-2xl">🏆</span>
              </div>
              <div className="font-oswald text-xl font-bold text-white">
                {collectedCards.filter(c => c.rarity === 'legendary').length}
              </div>
              <div className="text-xs text-gray-400">传奇</div>
            </div>
            <div className="text-center">
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: `${RARITY_COLORS.epic}22` }}
              >
                <span className="text-2xl">💎</span>
              </div>
              <div className="font-oswald text-xl font-bold text-white">
                {collectedCards.filter(c => c.rarity === 'epic').length}
              </div>
              <div className="text-xs text-gray-400">史诗</div>
            </div>
            <div className="text-center">
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: `${RARITY_COLORS.rare}22` }}
              >
                <span className="text-2xl">💠</span>
              </div>
              <div className="font-oswald text-xl font-bold text-white">
                {collectedCards.filter(c => c.rarity === 'rare').length}
              </div>
              <div className="text-xs text-gray-400">稀有</div>
            </div>
            <div className="text-center">
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: `${RARITY_COLORS.common}22` }}
              >
                <span className="text-2xl">⬜</span>
              </div>
              <div className="font-oswald text-xl font-bold text-white">
                {collectedCards.filter(c => c.rarity === 'common').length}
              </div>
              <div className="text-xs text-gray-400">普通</div>
            </div>
          </div>
        </div>

        <div className="glass-effect p-6 rounded-xl">
          <h2 className="font-orbitron font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Medal className="w-5 h-5 text-gold" />
            成就 ({unlockedAchievements.length}/{achievements.length})
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {achievements.map(achievement => (
              <div
                key={achievement.id}
                className={`
                  p-4 rounded-lg transition-all
                  ${achievement.unlocked 
                    ? 'bg-gold/10 border border-gold/30' 
                    : 'bg-white/5 opacity-50'
                  }
                `}
              >
                <div className="text-3xl mb-2">
                  {achievement.unlocked ? '🏅' : '🔒'}
                </div>
                <h3 className="font-orbitron font-semibold text-white text-sm mb-1">
                  {achievement.name}
                </h3>
                <p className="text-xs text-gray-400">
                  {achievement.description}
                </p>
                {achievement.unlocked && achievement.unlockedAt && (
                  <div className="text-xs text-gold mt-2">
                    已解锁
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
