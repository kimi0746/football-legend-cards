export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const calculateDamage = (
  attacker: { attack: number; skills: string[] },
  defender: { defense: number; skills: string[] }
): number => {
  const attackerBonus = attacker.skills.length > 0 ? 1.3 : 1;
  const defenseBonus = defender.skills.length > 0 ? 0.7 : 1;
  
  const baseDamage = attacker.attack * attackerBonus - defender.defense * defenseBonus;
  return Math.max(1, Math.floor(baseDamage * 0.5));
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const getRarityColor = (rarity: string): string => {
  const colors: Record<string, string> = {
    common: '#6b7280',
    rare: '#3b82f6',
    epic: '#a855f7',
    legendary: '#f59e0b',
  };
  return colors[rarity] || colors.common;
};

export const getPositionIcon = (position: string): string => {
  const icons: Record<string, string> = {
    forward: '⚽',
    midfielder: '🎯',
    defender: '🛡️',
    goalkeeper: '🧤',
  };
  return icons[position] || '⚽';
};
