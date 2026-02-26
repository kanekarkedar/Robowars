import React from 'react';
import { useStore } from '../store';
import { Bot, Weapon } from '../types';

interface BotEditorProps {
  bot: Bot;
}

const BotEditor: React.FC<BotEditorProps> = ({ bot }) => {
  const { updateBot } = useStore();

  const handleStatChange = (stat: keyof Bot, value: string | number) => {
    if (typeof value === 'number' && (value < 1 || value > 10)) return;
    updateBot(bot.id, { [stat]: value });
  };

  const weapons: Weapon[] = ['laser', 'missile', 'shield'];

  return (
    <div className="border border-green-500/20 rounded-lg p-4 space-y-4 bg-black/20">
      <h2 className="text-xl font-bold" style={{ color: bot.color }}>{bot.name}</h2>
      
      {/* Text input for name */}
      <div>
        <label className="text-xs text-stone-400">MODEL NAME</label>
        <input 
          type="text"
          value={bot.name}
          onChange={(e) => handleStatChange('name', e.target.value)}
          className="w-full bg-stone-900 border border-stone-700 rounded-md p-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Sliders for stats */}
      {['power', 'armor', 'speed'].map((stat) => (
        <div key={stat}>
          <label className="text-xs text-stone-400 uppercase">{stat}</label>
          <div className="flex items-center space-x-4">
            <input 
              type="range"
              min="1"
              max="10"
              value={bot[stat as keyof Bot] as number}
              onChange={(e) => handleStatChange(stat as keyof Bot, parseInt(e.target.value, 10))}
              className="w-full h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <span className="font-bold text-lg w-8 text-right">{bot[stat as keyof Bot]}</span>
          </div>
        </div>
      ))}

      {/* Weapon Selector */}
      <div>
        <label className="text-xs text-stone-400">WEAPON SYSTEM</label>
        <div className="grid grid-cols-3 gap-2 mt-1">
          {weapons.map(weapon => (
            <button 
              key={weapon}
              onClick={() => handleStatChange('weapon', weapon)}
              className={`p-2 rounded-md text-center text-sm font-bold transition-all ${bot.weapon === weapon ? 'bg-green-500 text-black' : 'bg-stone-800 hover:bg-stone-700'}`}>
              {weapon.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BotEditor;
