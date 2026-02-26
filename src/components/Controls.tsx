import React from 'react';
import { useStore } from '../store';
import BotEditor from './BotEditor';

const Controls = () => {
  const { player1, player2 } = useStore();

  return (
    <div className="h-full flex flex-col space-y-6">
      <h1 className="text-2xl font-bold text-green-400 text-center tracking-widest">BOT LAB</h1>
      <div className="flex-grow flex flex-col space-y-4 overflow-y-auto pr-2">
        <BotEditor bot={player1} />
        <BotEditor bot={player2} />
      </div>
    </div>
  );
};

export default Controls;


