import React from 'react';
import { Bot as BotType } from '../types';
import { motion } from 'framer-motion';
import { Chassis, WeaponSystem, Thrusters } from './BotParts';

interface BotProps {
  bot: BotType;
}

const Bot: React.FC<BotProps> = ({ bot }) => {
  return (
    <motion.g>
      <Chassis armor={bot.armor} color={bot.color} />
      <WeaponSystem power={bot.power} weapon={bot.weapon} color={bot.color} />
      <Thrusters speed={bot.speed} armor={bot.armor} />
    </motion.g>
  );
};

export default Bot;

