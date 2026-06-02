# 足球传奇卡牌游戏 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        A[React 18 应用]
        B[Zustand 状态管理]
        C[TailwindCSS 样式]
    end

    subgraph 业务逻辑层
        D[卡牌对战引擎]
        E[动画系统]
        F[抽卡系统]
    end

    subgraph 数据层
        G[本地存储]
        H[Mock 数据]
    end

    A --> B
    B --> D
    B --> F
    D --> E
    F --> G
    A --> H
```

## 2. 技术选型

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **路由管理**：React Router DOM 6
- **动画库**：Framer Motion
- **图标库**：Lucide React
- **后端服务**：无（纯前端 Demo）

## 3. 路由定义

| 路由 | 页面名称 | 功能描述 |
|------|----------|----------|
| / | 首页 | 英雄展示、快速开始入口 |
| /collection | 卡牌收藏 | 展示和管理已收集卡牌 |
| /deck | 卡组构建 | 创建和编辑对战卡组 |
| /battle | 对战大厅 | 进入对战匹配界面 |
| /battle/:id | 对战场景 | 进行实时对战 |
| /profile | 个人中心 | 战绩统计、成就展示 |
| /settings | 设置 | 用户设置 |

## 4. 组件结构

```
src/
├── components/
│   ├── cards/
│   │   ├── Card.tsx           # 基础卡牌组件
│   │   ├── CardDetail.tsx     # 卡牌详情弹窗
│   │   ├── CardGrid.tsx       # 卡牌网格展示
│   │   └── CardSkeleton.tsx   # 卡牌加载骨架
│   ├── battle/
│   │   ├── BattleArena.tsx    # 对战场景
│   │   ├── BattleCard.tsx     # 对战中的卡牌
│   │   ├── PlayerHand.tsx     # 玩家手牌
│   │   ├── HealthBar.tsx      # 生命值条
│   │   └── DamageNumber.tsx   # 伤害数字飘字
│   ├── collection/
│   │   ├── CollectionFilter.tsx  # 筛选器
│   │   └── RarityBadge.tsx       # 稀有度标识
│   ├── layout/
│   │   ├── Navbar.tsx         # 导航栏
│   │   ├── Header.tsx         # 页面头部
│   │   └── Footer.tsx         # 页面底部
│   └── ui/
│       ├── Button.tsx        # 按钮组件
│       ├── Modal.tsx          # 弹窗组件
│       ├── ProgressBar.tsx    # 进度条
│       └── ParticleEffect.tsx # 粒子效果
├── pages/
│   ├── HomePage.tsx           # 首页
│   ├── CollectionPage.tsx     # 卡牌收藏页
│   ├── DeckBuilderPage.tsx    # 卡组构建页
│   ├── BattlePage.tsx         # 对战大厅页
│   ├── BattleScenePage.tsx    # 对战场景页
│   └── ProfilePage.tsx        # 个人中心页
├── stores/
│   ├── cardStore.ts           # 卡牌数据状态
│   ├── battleStore.ts         # 对战状态
│   ├── userStore.ts           # 用户状态
│   └── collectionStore.ts     # 收藏状态
├── hooks/
│   ├── useBattle.ts           # 对战逻辑 Hook
│   ├── useCards.ts            # 卡牌数据 Hook
│   └── useAnimation.ts        # 动画控制 Hook
├── data/
│   ├── cards.ts               # 卡牌数据
│   ├── players.ts             # 球员数据
│   └── skills.ts              # 技能数据
├── utils/
│   ├── battleEngine.ts        # 对战引擎
│   ├── cardGacha.ts           # 抽卡系统
│   └── helpers.ts             # 辅助函数
├── styles/
│   └── globals.css            # 全局样式
└── App.tsx                    # 应用入口
```

## 5. 数据模型

### 5.1 卡牌数据结构

```typescript
interface Card {
  id: string;
  name: string;
  playerId: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  position: 'forward' | 'midfielder' | 'defender' | 'goalkeeper';
  stats: {
    attack: number;
    defense: number;
    speed: number;
  };
  skills: string[];
  image: string;
  description: string;
}
```

### 5.2 球员数据结构

```typescript
interface Player {
  id: string;
  name: string;
  nationality: string;
  era: string;
  achievements: string[];
  image: string;
}
```

### 5.3 对战数据结构

```typescript
interface BattleState {
  playerHealth: number;
  opponentHealth: number;
  playerHand: Card[];
  opponentHand: Card[];
  playerField: Card[];
  opponentField: Card[];
  currentTurn: 'player' | 'opponent';
  battleLog: BattleLog[];
}
```

## 6. 状态管理设计

```mermaid
graph LR
    A[用户交互] --> B[Zustand Store]
    B --> C[更新状态]
    C --> D[触发重渲染]
    D --> E[UI 更新]
    E --> A
```

### 6.1 核心 Store

| Store | 职责 | 主要状态 |
|-------|------|----------|
| cardStore | 管理卡牌数据 | allCards, collectedCards |
| battleStore | 管理对战状态 | battleState, currentTurn |
| userStore | 管理用户数据 | user, settings |
| collectionStore | 管理收藏状态 | filters, sortBy |

## 7. 性能优化策略

- 使用 React.memo 优化卡牌组件渲染
- 使用 useMemo 缓存计算属性
- 使用 useCallback 优化回调函数
- 图片懒加载（Intersection Observer）
- 动画使用 CSS transform 代替位置属性
- 虚拟滚动优化长列表（卡牌网格）
