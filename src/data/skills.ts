export interface Skill {
  id: string;
  name: string;
  description: string;
  effect: string;
  icon: string;
}

export const skills: Skill[] = [
  {
    id: 'god-hand',
    name: '上帝之手',
    description: '马拉多纳的传奇进球',
    effect: '攻击力+30%',
    icon: '✋',
  },
  {
    id: 'world-cup-champion',
    name: '世界杯冠军',
    description: '三夺世界杯的荣耀',
    effect: '全体属性+15',
    icon: '🏆',
  },
  {
    id: 'libero',
    name: '自由人战术',
    description: '贝肯鲍尔独创的战术',
    effect: '防守+40%',
    icon: '🛡️',
  },
  {
    id: 'total-football',
    name: '全攻全守',
    description: '克鲁伊夫的革命性战术',
    effect: '速度+35%',
    icon: '⚡',
  },
  {
    id: 'alien',
    name: '外星人',
    description: '罗纳尔多的恐怖实力',
    effect: '攻击+50%',
    icon: '👽',
  },
  {
    id: 'goat',
    name: '山羊',
    description: 'GOAT的终极形态',
    effect: '全属性+25%',
    icon: '🐐',
  },
  {
    id: 'art-master',
    name: '艺术大师',
    description: '齐达内的优雅球风',
    effect: '技能伤害+35%',
    icon: '🎨',
  },
  {
    id: 'free-kick',
    name: '圆月弯刀',
    description: '贝克汉姆的招牌任意球',
    effect: '远程攻击+40%',
    icon: '🌙',
  },
  {
    id: 'legend-keeper',
    name: '传奇门神',
    description: '布冯的铜墙铁壁',
    effect: '防守+50%',
    icon: '🧤',
  },
  {
    id: 'happy-football',
    name: '快乐足球',
    description: '罗纳尔迪尼奥的魔力',
    effect: '闪避+30%',
    icon: '⚽',
  },
  {
    id: 'samba-style',
    name: '桑巴风格',
    description: '内马尔的华丽过人',
    effect: '速度+25%',
    icon: '💃',
  },
  {
    id: 'pass-master',
    name: '传球大师',
    description: '哈维的精准传球',
    effect: '队友攻击+20%',
    icon: '🎯',
  },
];
