import React from 'react';
import { Home, Users, Swords, User, LayoutGrid } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/collection', icon: LayoutGrid, label: '收藏' },
  { path: '/deck', icon: Users, label: '卡组' },
  { path: '/battle', icon: Swords, label: '对战' },
  { path: '/profile', icon: User, label: '我的' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass-effect border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`
                  flex flex-col items-center gap-1 px-4 py-2 rounded-lg
                  transition-all duration-200
                  ${isActive 
                    ? 'text-gold bg-gold/10' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'animate-pulse' : ''}`} />
                <span className="text-xs font-rajdhani font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
