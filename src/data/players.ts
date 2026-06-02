export interface Player {
  id: string;
  name: string;
  nationality: string;
  nationalityCode: string;
  era: string;
  achievements: string[];
  image: string;
}

export const players: Player[] = [
  {
    id: 'maradona',
    name: '迭戈·马拉多纳',
    nationality: '阿根廷',
    nationalityCode: 'AR',
    era: '1980s',
    achievements: ['1986年世界杯冠军', '上帝之手', '世纪进球'],
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=500&fit=crop',
  },
  {
    id: 'pele',
    name: '贝利',
    nationality: '巴西',
    nationalityCode: 'BR',
    era: '1960s-1970s',
    achievements: ['三夺世界杯冠军', '1281粒进球', '球王称号'],
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=500&fit=crop',
  },
  {
    id: 'beckenbauer',
    name: '弗朗茨·贝肯鲍尔',
    nationality: '德国',
    nationalityCode: 'DE',
    era: '1970s',
    achievements: ['自由人战术创始人', '世界杯冠军', '足球皇帝'],
    image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=400&h=500&fit=crop',
  },
  {
    id: 'cruyff',
    name: '约翰·克鲁伊夫',
    nationality: '荷兰',
    nationalityCode: 'NL',
    era: '1970s',
    achievements: ['全攻全守战术', '三次金球奖', '球圣'],
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=500&fit=crop',
  },
  {
    id: 'ronaldo',
    name: '罗纳尔多',
    nationality: '巴西',
    nationalityCode: 'BR',
    era: '1990s-2000s',
    achievements: ['外星人称号', '两届世界杯冠军', '三次世界足球先生'],
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=500&fit=crop',
  },
  {
    id: 'messi',
    name: '莱昂内尔·梅西',
    nationality: '阿根廷',
    nationalityCode: 'AR',
    era: '2000s-2020s',
    achievements: ['8座金球奖', '世界杯冠军', '球王'],
    image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&h=500&fit=crop',
  },
  {
    id: 'zidane',
    name: '齐内丁·齐达内',
    nationality: '法国',
    nationalityCode: 'FR',
    era: '1990s-2000s',
    achievements: ['世界杯冠军', '欧洲杯冠军', '艺术大师'],
    image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&h=500&fit=crop',
  },
  {
    id: 'beckham',
    name: '大卫·贝克汉姆',
    nationality: '英格兰',
    nationalityCode: 'GB',
    era: '1990s-2000s',
    achievements: ['任意球大师', '万人迷', '三冠王'],
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=500&fit=crop',
  },
  {
    id: 'buffon',
    name: '吉安路易吉·布冯',
    nationality: '意大利',
    nationalityCode: 'IT',
    era: '1990s-2010s',
    achievements: ['世界杯冠军', '传奇门神', '尤文图斯象征'],
    image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=400&h=500&fit=crop',
  },
  {
    id: 'ronaldinho',
    name: '罗纳尔迪尼奥',
    nationality: '巴西',
    nationalityCode: 'BR',
    era: '2000s',
    achievements: ['足球精灵', '快乐足球', '金球奖得主'],
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=500&fit=crop',
  },
  {
    id: 'neymar',
    name: '内马尔',
    nationality: '巴西',
    nationalityCode: 'BR',
    era: '2010s-2020s',
    achievements: ['桑巴足球传承', 'MSN组合', ' Neymar Jr'],
    image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400&h=500&fit=crop',
  },
  {
    id: 'xavi',
    name: '哈维·埃尔南德斯',
    nationality: '西班牙',
    nationalityCode: 'ES',
    era: '2000s-2010s',
    achievements: ['中场大师', '西班牙王朝', '传球艺术家'],
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=500&fit=crop',
  },
];
