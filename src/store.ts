import { create } from 'zustand';
import { Bot, Weapon } from './types';

export type GameState = 'idle' | 'approach' | 'attack' | 'impact' | 'gameOver';

interface AppState {
  player1: Bot;
  player2: Bot;
  gameState: GameState;
  winner: 'player1' | 'player2' | null;
  updateBot: (id: 'player1' | 'player2', updatedBot: Partial<Bot>) => void;
  fight: () => void;
  reset: () => void;
}

const initialBots: {
  player1: Bot;
  player2: Bot;
} = {
  player1: {
    id: 'player1',
    name: 'Titan Prime',
    color: '#ff4141',
    power: 8,
    armor: 6,
    speed: 4,
    weapon: 'laser',
  },
  player2: {
    id: 'player2',
    name: 'Vortex',
    color: '#41a6ff',
    power: 6,
    armor: 4,
    speed: 8,
    weapon: 'missile',
  },
};

const weaponLogic: { [key in Weapon]: Weapon } = {
  laser: 'shield',
  missile: 'laser',
  shield: 'missile',
};

interface WeaponBuff {
  power: number;
  speed: number;
  armor: number;
  armorPen: number;
}

const weaponBuffs: { [key in Weapon]: WeaponBuff } = {
  laser:   { power: 2, speed: -1, armor: 0, armorPen: 0 },
  missile: { power: -1, speed: 0, armor: 0, armorPen: 3 },
  shield:  { power: -2, speed: 0, armor: 2, armorPen: 0 },
}

const TOTAL_STAT_POINTS = 18;

export const useStore = create<AppState>((set, get) => ({
  ...initialBots,
  gameState: 'idle',
  winner: null,
  updateBot: (id, updatedBot) => set(state => {
    const currentBot = state[id];
    const newBot = { ...currentBot, ...updatedBot };

    const changedStat = Object.keys(updatedBot)[0] as keyof Bot;
    const changedValue = updatedBot[changedStat] as number;
    const oldValue = currentBot[changedStat] as number;
    const delta = changedValue - oldValue;

    if (delta !== 0 && typeof changedValue === 'number') {
      let otherStats = ['power', 'armor', 'speed'].filter(s => s !== changedStat);
      let remainingDelta = -delta;

      // Distribute the delta among the other stats
      for (let i = 0; i < otherStats.length; i++) {
        const statName = otherStats[i] as keyof Bot;
        let share = Math.round(remainingDelta / (otherStats.length - i));
        
        let currentStatValue = newBot[statName] as number;
        let newStatValue = currentStatValue + share;

        // Clamp values between 1 and 10
        newStatValue = Math.max(1, Math.min(10, newStatValue));
        share = newStatValue - currentStatValue;

        (newBot[statName] as number) = newStatValue;
        remainingDelta -= share;
      }

      // If there's any remainder, apply it to the first other stat
      if (remainingDelta !== 0) {
        const statName = otherStats[0] as keyof Bot;
        (newBot[statName] as number) = Math.max(1, Math.min(10, (newBot[statName] as number) + remainingDelta));
      }

      // Final check to ensure total points are conserved
      const currentTotal = newBot.power + newBot.armor + newBot.speed;
      const diff = TOTAL_STAT_POINTS - currentTotal;
      if (diff !== 0) {
        const statToAdjust = otherStats.find(s => s !== changedStat) as keyof Bot;
        (newBot[statToAdjust] as number) = Math.max(1, Math.min(10, (newBot[statToAdjust] as number) + diff));
      }
    }

    return { [id]: newBot };
  }),
  fight: () => {
    if (get().gameState !== 'idle') return;

    // Determine winner beforehand
    const { player1, player2 } = get();
    let winner: 'player1' | 'player2' | null = null;
    const p1Buff = weaponBuffs[player1.weapon];
    const p2Buff = weaponBuffs[player2.weapon];
    const p1Effective = { power: player1.power + p1Buff.power, armor: player1.armor + p1Buff.armor, speed: player1.speed + p1Buff.speed, armorPen: p1Buff.armorPen };
    const p2Effective = { power: player2.power + p2Buff.power, armor: player2.armor + p2Buff.armor, speed: player2.speed + p2Buff.speed, armorPen: p2Buff.armorPen };

    if (weaponLogic[player1.weapon] === player2.weapon) {
      winner = 'player2';
    } else if (weaponLogic[player2.weapon] === player1.weapon) {
      winner = 'player1';
    } else {
      const p1Score = p1Effective.power * 2 + (p1Effective.armor - p2Effective.armorPen) - p2Effective.speed;
      const p2Score = p2Effective.power * 2 + (p2Effective.armor - p1Effective.armorPen) - p1Effective.speed;
      if (p1Score > p2Score) {
        winner = 'player1';
      } else if (p2Score > p1Score) {
        winner = 'player2';
      } else {
        winner = p1Effective.speed > p2Effective.speed ? 'player1' : 'player2';
      }
    }

    // Start animation sequence
    set({ gameState: 'approach', winner: null });

    setTimeout(() => {
      set({ gameState: 'attack', winner }); // Set winner here for attack animation
    }, 700); // Approach duration

    setTimeout(() => {
      set({ gameState: 'impact' });
    }, 1200); // Attack duration

    setTimeout(() => {
      set({ gameState: 'gameOver' });
    }, 1700); // Impact duration
  },
  reset: () => set({ gameState: 'idle', winner: null }),
}));

