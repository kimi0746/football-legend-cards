import React from 'react';
import { Link } from 'react-router-dom';
import { Swords } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';

export const Header: React.FC = () => {
  const { username } = useUserStore();

  return (
    <header className="sticky top-0 z-30 glass-effect border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <Swords className="w-6 h-6 text-primary-dark" />
            </div>
            <div>
              <h1 className="font-orbitron font-bold text-xl text-gradient-gold">
                足球传奇
              </h1>
              <p className="text-xs text-gray-400">Legendary Cards</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="font-rajdhani font-semibold text-white">
                {username}
              </div>
              <div className="text-xs text-gray-400">Lv.10</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-gold/40 flex items-center justify-center border-2 border-gold">
              <span className="text-lg">⚽</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
