export type Weapon = 'laser' | 'missile' | 'shield';

export interface Bot {
  id: 'player1' | 'player2';
  name: string;
  color: string;
  // Core stats
  power: number; // Affects damage
  armor: number; // Affects health
  speed: number; // Affects initiative and evasion
  // Weapon system
  weapon: Weapon;
}

