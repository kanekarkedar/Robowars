import React from 'react';
import { useStore } from '../store';
import Bot from './Bot';
import { SvgFilters } from './BotParts';
import { motion, AnimatePresence } from 'framer-motion';

const WeaponEffect = ({ bot, isActive }: { bot: any; isActive: boolean }) => {
  if (!isActive) return null;

  if (bot.weapon === 'laser') {
    return <motion.line x1={bot.id === 'player1' ? -80 : 80} y1="-50" x2={bot.id === 'player1' ? 80 : -80} y2="-50" stroke={bot.color} strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
  }
  if (bot.weapon === 'missile') {
    return <motion.circle cx={bot.id === 'player1' ? -80 : 80} cy="-50" r="5" fill={bot.color} initial={{ x: 0 }} animate={{ x: bot.id === 'player1' ? 160 : -160 }} transition={{ duration: 0.5 }} />
  }
  if (bot.weapon === 'shield') {
    return <motion.circle cx={bot.id === 'player1' ? -100 : 100} cy="0" r="80" fill={bot.color + '44'} stroke={bot.color} strokeWidth="2" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} />
  }
  return null;
}

const Visualization = () => {
  const { player1, player2, gameState, winner, reset } = useStore();

  const shakeVariants = {
    impact: { 
      x: [0, -5, 5, -5, 5, 0], 
      transition: { duration: 0.4 } 
    },
    initial: { x: 0 },
  };

  const bot1Variants = {
    idle: { x: -150, rotate: 0 },
    approach: { x: -60, rotate: 10, transition: { type: 'spring', stiffness: 100 } },
    attack: { x: -70, rotate: -5, transition: { duration: 0.2 } },
    impact: { 
      x: winner === 'player1' ? -50 : -90, 
      rotate: winner === 'player1' ? 15 : -30,
      transition: { type: 'spring', stiffness: 200, damping: 10 } 
    },
    gameOver: { 
      x: winner === 'player1' ? -50 : -90, 
      rotate: winner === 'player1' ? 15 : -30,
    }
  };

  const bot2Variants = {
    idle: { x: 150, rotate: 0 },
    approach: { x: 60, rotate: -10, transition: { type: 'spring', stiffness: 100 } },
    attack: { x: 70, rotate: 5, transition: { duration: 0.2 } },
    impact: { 
      x: winner === 'player2' ? 50 : 90, 
      rotate: winner === 'player2' ? -15 : 30,
      transition: { type: 'spring', stiffness: 200, damping: 10 } 
    },
    gameOver: { 
      x: winner === 'player2' ? 50 : 90, 
      rotate: winner === 'player2' ? -15 : 30,
    }
  };

  return (
    <motion.div 
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      variants={shakeVariants}
      animate={gameState === 'impact' ? 'impact' : 'initial'}
    >
      <AnimatePresence>
        {gameState === 'gameOver' && (
          <motion.div 
            className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h2 className="text-6xl font-bold" style={{ color: winner === 'player1' ? player1.color : player2.color }}>
              {winner === 'player1' ? player1.name : player2.name} WINS
            </h2>
            <button 
              onClick={reset}
              className="mt-8 bg-stone-800 hover:bg-stone-700 text-white font-bold py-3 px-6 rounded-lg"
            >
              REMATCH
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <svg width="100%" height="100%" viewBox="-250 -180 500 360">
        <defs>
          <radialGradient id="vignette" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
          </radialGradient>
        </defs>
        <SvgFilters />
        <rect x="-250" y="-180" width="500" height="360" fill="#1a1a1a" />
        <g opacity="0.5">
            {[...Array(20)].map((_, i) => (
                <line key={`v-${i}`} x1={-250 + i * 25} y1="-180" x2={-250 + i * 25} y2="180" stroke="#333" strokeWidth="0.5" />
            ))}
            {[...Array(15)].map((_, i) => (
                <line key={`h-${i}`} x1="-250" y1={-180 + i * 25} x2="250" y2={-180 + i * 25} stroke="#333" strokeWidth="0.5" />
            ))}
        </g>
        <rect x="-250" y="-180" width="500" height="360" fill="url(#vignette)" />
        <g>
          <WeaponEffect bot={player1} isActive={gameState === 'attack'} />
          <WeaponEffect bot={player2} isActive={gameState === 'attack'} />
        </g>
        <motion.g
          variants={bot1Variants}
          animate={gameState}
          initial="idle"
        >
          <Bot bot={player1} />
        </motion.g>
        <motion.g
          variants={bot2Variants}
          animate={gameState}
          initial="idle"
        >
          <Bot bot={player2} />
        </motion.g>
      </svg>
    </motion.div>
  );
};

export default Visualization;



