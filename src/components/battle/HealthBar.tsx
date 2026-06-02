import React from 'react';

interface HealthBarProps {
  current: number;
  max: number;
  isPlayer: boolean;
}

export const HealthBar: React.FC<HealthBarProps> = ({ current, max, isPlayer }) => {
  const percentage = Math.max(0, (current / max) * 100);
  const color = percentage > 50 ? 'bg-gradient-to-r from-green-500 to-green-400' 
    : percentage > 25 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400'
    : 'bg-gradient-to-r from-red-500 to-red-400';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-orbitron font-semibold text-white text-sm">
          {isPlayer ? '你' : '对手'}
        </span>
        <span className="font-oswald font-bold text-lg text-white">
          {current} / {max}
        </span>
      </div>
      <div className="stat-bar h-4 rounded-full overflow-hidden border border-white/20">
        <div
          className={`${color} stat-bar-fill h-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default HealthBar;
