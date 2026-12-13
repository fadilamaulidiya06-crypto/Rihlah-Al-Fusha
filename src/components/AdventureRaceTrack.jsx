import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flag, Trophy, Zap } from 'lucide-react';
import { AdventurerSprite, RivalSprite } from './GameIllustrations';

/**
 * Animated Adventure Race Track (Ocean Sailing / Desert Running / Bazaar Sprint / Tower Ascent)
 * Shows the player and their Rival ("Faris") actively moving across the terrain toward the finish key!
 */
export default function AdventureRaceTrack({
  terrain = 'ocean', // 'ocean' | 'desert' | 'bazaar' | 'tower'
  gender = 'boy',
  playerName = 'Musafir',
  playerProgress = 0, // 0 to 100
  rivalProgress = 0,  // 0 to 100
  onRivalTick,
  isPaused = false,
  isBoosting = false
}) {
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      if (onRivalTick) onRivalTick();
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, onRivalTick]);

  const clampedPlayer = Math.min(92, Math.max(4, playerProgress * 0.88 + 4));
  const clampedRival = Math.min(92, Math.max(4, rivalProgress * 0.88 + 4));

  const isAhead = playerProgress >= rivalProgress;

  return (
    <div className="relative w-full h-44 sm:h-48 overflow-hidden select-none border-b-4 border-indigo-950">
      {/* TERRAIN BACKGROUNDS */}
      {terrain === 'ocean' && (
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-cyan-300 to-blue-600">
          {/* Sun & Clouds */}
          <circle cx="88%" cy="22%" r="22" className="fill-yellow-200 opacity-80" />
          <svg viewBox="0 0 800 100" className="absolute top-2 left-0 w-full opacity-80 animate-cloud">
            <g fill="#ffffff">
              <circle cx="120" cy="30" r="18" />
              <circle cx="142" cy="26" r="24" />
              <circle cx="165" cy="32" r="16" />
              <circle cx="520" cy="24" r="16" />
              <circle cx="545" cy="20" r="22" />
            </g>
          </svg>
          {/* Animated Ocean Waves */}
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-8 left-0 w-[120%] h-14 animate-wave opacity-80">
            <path d="M0,40 Q150,10 300,40 T600,40 T900,40 T1200,40 L1200,120 L0,120 Z" fill="#0284c7" />
          </svg>
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-[120%] h-14 animate-wave">
            <path d="M0,30 Q150,60 300,30 T600,30 T900,30 T1200,30 L1200,120 L0,120 Z" fill="#1d4ed8" />
          </svg>
        </div>
      )}

      {terrain === 'desert' && (
        <div className="absolute inset-0 bg-gradient-to-b from-amber-300 via-orange-200 to-amber-500">
          {/* Blazing Sun */}
          <div className="absolute top-4 right-12 w-12 h-12 rounded-full bg-yellow-100 shadow-[0_0_30px_#fef08a]" />
          {/* Moving Dunes & Pyramids/Palms */}
          <svg viewBox="0 0 1200 140" preserveAspectRatio="none" className="absolute bottom-6 left-0 w-full h-24">
            <path d="M0,90 Q240,20 520,95 T1200,70 L1200,140 L0,140 Z" fill="#f59e0b" />
            <path d="M0,105 Q380,45 780,110 T1200,85 L1200,140 L0,140 Z" fill="#d97706" />
          </svg>
          <div className="absolute bottom-0 inset-x-0 h-8 bg-amber-700 border-t-2 border-amber-400" />
        </div>
      )}

      {terrain === 'bazaar' && (
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-400 via-teal-200 to-amber-100">
          {/* Bazaar Tents Skyline */}
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute bottom-8 left-0 w-full h-24 opacity-85">
            <polygon points="60,90 110,45 160,90" fill="#e11d48" />
            <rect x="70" y="90" width="80" height="30" fill="#fef3c7" />
            <polygon points="320,90 380,40 440,90" fill="#d97706" />
            <rect x="330" y="90" width="100" height="30" fill="#fde68a" />
            <polygon points="640,90 700,45 760,90" fill="#059669" />
            <rect x="650" y="90" width="100" height="30" fill="#fef3c7" />
          </svg>
          <div className="absolute bottom-0 inset-x-0 h-9 bg-stone-600 border-t-2 border-amber-300" />
        </div>
      )}

      {terrain === 'tower' && (
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 via-purple-700 to-fuchsia-600">
          {/* Starry Citadel Sky */}
          <div className="absolute top-5 right-16 w-9 h-9 rounded-full bg-amber-200 opacity-90 shadow-[0_0_20px_#fde047]" />
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute bottom-8 left-0 w-full h-24 opacity-60">
            <rect x="140" y="35" width="50" height="85" fill="#311042" />
            <polygon points="135,35 165,10 195,35" fill="#fbbf24" />
            <rect x="520" y="25" width="60" height="95" fill="#311042" />
            <polygon points="515,25 550,0 585,25" fill="#fbbf24" />
          </svg>
          <div className="absolute bottom-0 inset-x-0 h-9 bg-purple-950 border-t-2 border-fuchsia-400" />
        </div>
      )}

      {/* TOP RACE STATUS HUD */}
      <div className="absolute top-2.5 left-3 right-3 z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-indigo-950/85 backdrop-blur-sm text-white px-3 py-1 rounded-full border border-white/20 text-[11px] sm:text-xs font-extrabold shadow">
          <span>
            {terrain === 'ocean' && '⛵ Berlayar Menyusuri Lautan'}
            {terrain === 'desert' && '🏜️ Berlari Melintasi Padang Pasir'}
            {terrain === 'bazaar' && '🕌 Pacu Langkah di Jalan Pasar'}
            {terrain === 'tower' && '🏰 Mendaki Jalur Menara'}
          </span>
        </div>

        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-black shadow border ${
            isAhead
              ? 'bg-emerald-500 text-white border-emerald-200'
              : 'bg-rose-600 text-white border-rose-200 animate-pulse'
          }`}
        >
          <Trophy className="w-3.5 h-3.5" />
          {isAhead
            ? `Kamu Memimpin! (${Math.round(playerProgress)}% vs ${Math.round(rivalProgress)}%)`
            : `Saingan Menyalip! (${Math.round(rivalProgress)}% vs ${Math.round(playerProgress)}%)`}
        </div>
      </div>

      {/* FINISH LINE FLAG ON THE RIGHT */}
      <div className="absolute right-3 bottom-7 z-10 flex flex-col items-center">
        <div className="bg-amber-400 text-indigo-950 p-1.5 rounded-xl border-2 border-white shadow-lg animate-bounce">
          <Flag className="w-4 h-4 fill-indigo-950" />
        </div>
        <span className="text-[9px] font-black bg-indigo-950 text-amber-300 px-1.5 py-0.5 rounded mt-0.5">
          FINIS
        </span>
      </div>

      {/* RIVAL RACER ("FARIS") ON TRACK */}
      <motion.div
        className="absolute bottom-6 z-10 -translate-x-1/2 flex flex-col items-center"
        animate={{ left: `${clampedRival}%` }}
        transition={{ type: 'spring', stiffness: 70, damping: 16 }}
      >
        <span className="bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow border border-white mb-0.5 whitespace-nowrap">
          ⚔️ Faris (Saingan)
        </span>
        {terrain === 'ocean' ? (
          <div className="relative flex flex-col items-center">
            <RivalSprite isRunning={true} className="w-12 h-14 -mb-3" />
            {/* Rival Red Wooden Boat */}
            <svg viewBox="0 0 90 30" className="w-16 h-6">
              <path d="M5,8 L85,8 L72,26 L18,26 Z" fill="#991b1b" stroke="#fbbf24" strokeWidth="2" />
            </svg>
          </div>
        ) : (
          <RivalSprite isRunning={true} className="w-14 h-16" />
        )}
      </motion.div>

      {/* PLAYER RACER ON TRACK */}
      <motion.div
        className="absolute bottom-3 z-20 -translate-x-1/2 flex flex-col items-center"
        animate={{ left: `${clampedPlayer}%` }}
        transition={{ type: 'spring', stiffness: 90, damping: 14 }}
      >
        <div className="flex items-center gap-1 bg-amber-400 text-indigo-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md border border-white mb-0.5 whitespace-nowrap">
          {isBoosting && <Zap className="w-3 h-3 fill-orange-600 text-orange-600" />}
          <span>{playerName}</span>
        </div>
        {terrain === 'ocean' ? (
          <div className="relative flex flex-col items-center">
            <AdventurerSprite gender={gender} isWalking={true} className="w-14 h-16 -mb-3" />
            {/* Player Golden/Teal Ship */}
            <svg viewBox="0 0 100 32" className="w-20 h-7 drop-shadow">
              <path d="M4,8 L96,8 L80,28 L20,28 Z" fill="#0d9488" stroke="#fef08a" strokeWidth="2.5" />
            </svg>
          </div>
        ) : (
          <AdventurerSprite gender={gender} isWalking={true} className="w-16 h-20 drop-shadow-md" />
        )}
      </motion.div>
    </div>
  );
}
