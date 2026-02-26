import React from 'react';
import { motion } from 'framer-motion';

// --- SVG Filter Definitions ---
export const SvgFilters = () => (
  <defs>
    <linearGradient id="metal-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style={{ stopColor: '#d0d0d0', stopOpacity: 1 }} />
      <stop offset="100%" style={{ stopColor: '#707070', stopOpacity: 1 }} />
    </linearGradient>
    <radialGradient id="glow-gradient">
      <stop offset="0%" style={{ stopColor: 'white', stopOpacity: 0.7}} />
      <stop offset="100%" style={{ stopColor: 'white', stopOpacity: 0}} />
    </radialGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="coloredBlur" />
      <feMerge>
        <feMergeNode in="coloredBlur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="drop-shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="5" dy="10" stdDeviation="6" floodColor="#000000" floodOpacity="0.7" />
    </filter>
  </defs>
);

// --- CHASSIS COMPONENTS ---
export const Chassis = ({ armor, color }: { armor: number; color: string }) => {
  const width = 80 + armor * 8;
  const height = 60 + armor * 6;
  const heavy = armor > 5;

  return (
    <motion.g filter="url(#drop-shadow)" initial={{ y: 0 }} animate={{ y: [-2, 2, -2] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
      <rect x={-width/2} y={-height/2} width={width} height={height} rx={heavy ? 8 : 15} fill="url(#metal-gradient)" stroke="#111" strokeWidth="4" />
      <rect x={-width/2+6} y={-height/2+6} width={width-12} height={height-12} rx={heavy ? 5 : 12} fill="#555" />
      <path d={`M ${-width/2+18},0 L -30,-25 L 30,-25 L ${width/2-18},0 L 30,25 L -30,25 Z`} fill={color} opacity="0.3" />
      <path d={`M ${-width/2+22},0 L -25,-20 L 25,-20 L ${width/2-22},0 L 25,20 L -25,20 Z`} fill={color} opacity="0.6" stroke={color} strokeWidth="1.5" />
      <motion.circle cx="0" cy="0" r="12" fill={color} filter="url(#glow)" initial={{ scale: 1, opacity: 0.6 }} animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="0" cy="0" r="6" fill="url(#glow-gradient)" />
    </motion.g>
  );
};

// --- WEAPON COMPONENTS ---
export const WeaponSystem = ({ power, weapon, color }: { power: number; weapon: string; color: string }) => {
  const size = 20 + power * 3.5;
  
  return (
    <g filter="url(#drop-shadow)">
      {weapon === 'laser' && (
        <g transform="translate(0, -45)">
          <path d={`M -${size*0.7},10 L -${size*0.5},-40 L ${size*0.5},-40 L ${size*0.7},10 Z`} fill="#222" />
          <path d={`M -${size*0.4},5 L -${size*0.25},-35 L ${size*0.25},-35 L ${size*0.4},5 Z`} fill="url(#metal-gradient)" />
          <rect x={-size*0.15} y="-45" width={size*0.3} height="10" fill="#111" />
          <motion.circle cx="0" cy="-48" r={size/6} fill={color} filter="url(#glow)" initial={{ r: size/6 }} animate={{ r: [size/6, size/5, size/6] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
        </g>
      )}
      {weapon === 'missile' && (
        <g transform="translate(0, -50)">
          <rect x={-size} y={-22} width={size*2} height={44} rx="8" fill="#222" />
          <rect x={-size+4} y={-18} width={size*2-8} height={36} rx="6" fill="#444" />
          <rect x={-size+10} y={-14} width={size*2-20} height={28} rx="3" fill="#111" />
          <motion.circle cx={-size/1.5} cy="0" r="8" fill={color} filter="url(#glow)" initial={{ y: 0 }} animate={{ y: [-3, 3, -3] }} transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.circle cx={size/1.5} cy="0" r="8" fill={color} filter="url(#glow)" initial={{ y: 0 }} animate={{ y: [3, -3, 3] }} transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
        </g>
      )}
      {weapon === 'shield' && (
        <g transform="translate(0, -40)">
          <motion.path d="M -30,0 A 30,30 0 0,1 30,0" fill="none" stroke={color} strokeWidth="6" opacity="0.6" filter="url(#glow)" initial={{ opacity: 0.6 }} animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.path d="M -40,-5 A 40,40 0 0,1 40,-5" fill="none" stroke={color} strokeWidth="4" opacity="0.3" initial={{ opacity: 0.3 }} animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
        </g>
      )}
    </g>
  );
};

// --- THRUSTER COMPONENTS ---
export const Thrusters = ({ speed, armor }: { speed: number; armor: number }) => {
  const thrusterCount = 2 + Math.floor(speed / 3);
  const bodyWidth = 80 + armor * 8;
  const bodyHeight = 60 + armor * 6;
  const y = bodyHeight / 2;

  return (
    <g filter="url(#drop-shadow)">
      {Array.from({ length: thrusterCount }).map((_, i) => {
        const x = -bodyWidth/3 + (i * (bodyWidth/1.5) / (thrusterCount -1 || 1));
        return (
          <g key={i} transform={`translate(${x}, ${y})`}>
            <path d={`M -14,0 L -10,22 L 10,22 L 14,0 Z`} fill="#222" />
            <path d="M -12,0 L -8,20 L 8,20 L 12,0 Z" fill="url(#metal-gradient)" />
            <motion.ellipse cx="0" cy="20" rx="7" ry={4 + speed * 0.7} fill="#0ff" filter="url(#glow)" initial={{ ry: 4 + speed * 0.7 }} animate={{ ry: [4 + speed * 0.7, 5 + speed, 4 + speed * 0.7] }} transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }} />
          </g>
        )
      })}
    </g>
  );
};

