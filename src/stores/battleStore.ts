import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Card } from '../data/types';

export type BattlePhase = 'idle' | 'matching' | 'ready' | 'battle' | 'finished';

export interface BattleLog {
  turn: number;
  action: string;
  damage?: number;
  cardName?: string;
  timestamp: number;
}

interface BattleStore {
  phase: BattlePhase;
  playerHealth: number;
  opponentHealth: number;
  playerHand: Card[];
  opponentHand: Card[];
  playerField: Card[];
  opponentField: Card[];
  currentTurn: 'player' | 'opponent';
  battleLog: BattleLog[];
  selectedCard: Card | null;
  turnCount: number;
  isPlayerWinner: boolean | null;
  
  setPhase: (phase: BattlePhase) => void;
  initializeBattle: (playerDeck: Card[], opponentDeck: Card[]) => void;
  selectCard: (card: Card | null) => void;
  playCard: (card: Card) => void;
  opponentPlay: () => void;
  attack: (attacker: Card, defender: Card, isPlayer: boolean) => void;
  nextTurn: () => void;
  endBattle: (playerWon: boolean) => void;
  resetBattle: () => void;
  getMaxHealth: () => number;
}

export const useBattleStore = create<BattleStore>()((set, get) => ({
  phase: 'idle',
  playerHealth: 100,
  opponentHealth: 100,
  playerHand: [],
  opponentHand: [],
  playerField: [],
  opponentField: [],
  currentTurn: 'player',
  battleLog: [],
  selectedCard: null,
  turnCount: 1,
  isPlayerWinner: null,
  
  setPhase: (phase) => set({ phase }),
  
  initializeBattle: (playerDeck, opponentDeck) => {
    const playerHand = playerDeck.slice(0, 3);
    const opponentHand = opponentDeck.slice(0, 3);
    
    set({
      phase: 'ready',
      playerHealth: 100,
      opponentHealth: 100,
      playerHand,
      opponentHand,
      playerField: [],
      opponentField: [],
      currentTurn: 'player',
      battleLog: [],
      selectedCard: null,
      turnCount: 1,
      isPlayerWinner: null,
    });
  },
  
  selectCard: (card) => set({ selectedCard: card }),
  
  playCard: (card) => {
    const state = get();
    if (state.currentTurn !== 'player' || state.phase !== 'battle') return;
    
    const cardIndex = state.playerHand.findIndex(c => c.id === card.id);
    if (cardIndex === -1) return;
    
    const newHand = [...state.playerHand];
    newHand.splice(cardIndex, 1);
    
    set({
      playerHand: newHand,
      playerField: [...state.playerField, card],
      selectedCard: null,
    });
    
    const log: BattleLog = {
      turn: state.turnCount,
      action: `玩家出牌: ${card.name}`,
      cardName: card.name,
      timestamp: Date.now(),
    };
    set({ battleLog: [...state.battleLog, log] });
    
    setTimeout(() => {
      get().nextTurn();
    }, 500);
  },
  
  opponentPlay: () => {
    const state = get();
    if (state.opponentHand.length === 0) {
      get().nextTurn();
      return;
    }
    
    const randomIndex = Math.floor(Math.random() * state.opponentHand.length);
    const card = state.opponentHand[randomIndex];
    
    const newHand = [...state.opponentHand];
    newHand.splice(randomIndex, 1);
    
    set({
      opponentHand: newHand,
      opponentField: [...state.opponentField, card],
    });
    
    const log: BattleLog = {
      turn: state.turnCount,
      action: `对手出牌: ${card.name}`,
      cardName: card.name,
      timestamp: Date.now(),
    };
    set({ battleLog: [...state.battleLog, log] });
    
    if (state.playerField.length > 0 && state.opponentField.length > 0) {
      const playerCard = state.playerField[state.playerField.length - 1];
      setTimeout(() => {
        get().attack(playerCard, card, true);
      }, 1000);
    } else {
      setTimeout(() => {
        get().nextTurn();
      }, 1000);
    }
  },
  
  attack: (attacker, defender, isPlayer) => {
    const state = get();
    const attackerBonus = attacker.skills.length > 0 ? 1.3 : 1;
    const defenseBonus = defender.skills.length > 0 ? 0.7 : 1;
    
    const damage = Math.floor(
      (attacker.stats.attack * attackerBonus - defender.stats.defense * defenseBonus) * 0.5
    );
    const actualDamage = Math.max(1, damage);
    
    if (isPlayer) {
      set({
        opponentHealth: Math.max(0, state.opponentHealth - actualDamage),
      });
    } else {
      set({
        playerHealth: Math.max(0, state.playerHealth - actualDamage),
      });
    }
    
    const log: BattleLog = {
      turn: state.turnCount,
      action: `${attacker.name} 攻击 ${defender.name}，造成 ${actualDamage} 点伤害`,
      damage: actualDamage,
      cardName: attacker.name,
      timestamp: Date.now(),
    };
    set({ battleLog: [...state.battleLog, log] });
    
    const newHealth = isPlayer 
      ? Math.max(0, state.opponentHealth - actualDamage)
      : Math.max(0, state.playerHealth - actualDamage);
    
    if (newHealth <= 0) {
      setTimeout(() => {
        get().endBattle(isPlayer);
      }, 1000);
    } else {
      setTimeout(() => {
        get().nextTurn();
      }, 1000);
    }
  },
  
  nextTurn: () => {
    const state = get();
    set({
      currentTurn: state.currentTurn === 'player' ? 'opponent' : 'player',
      turnCount: state.turnCount + 1,
    });
    
    if (state.currentTurn === 'player' && state.opponentHand.length > 0) {
      setTimeout(() => {
        get().opponentPlay();
      }, 1500);
    }
  },
  
  endBattle: (playerWon) => set({
    phase: 'finished',
    isPlayerWinner: playerWon,
  }),
  
  resetBattle: () => set({
    phase: 'idle',
    playerHealth: 100,
    opponentHealth: 100,
    playerHand: [],
    opponentHand: [],
    playerField: [],
    opponentField: [],
    currentTurn: 'player',
    battleLog: [],
    selectedCard: null,
    turnCount: 1,
    isPlayerWinner: null,
  }),
  
  getMaxHealth: () => 100,
}));
