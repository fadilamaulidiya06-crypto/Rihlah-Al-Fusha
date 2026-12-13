import React from 'react';
import { motion } from 'framer-motion';

// 1. KARAKTER PETUALANG (MUSAFIR IKHWAN / AKHWAT)
export function AdventurerSprite({ gender = 'boy', isWalking = false, mood = 'happy', className = 'w-24 h-24' }) {
  return (
    <motion.svg
      viewBox="0 0 140 160"
      className={className}
      animate={
        isWalking
          ? { y: [0, -11, 0], rotate: [-5, 6, -5] }
          : { y: [0, -4, 0] }
      }
      transition={{
        repeat: Infinity,
        duration: isWalking ? 0.38 : 2.1,
        ease: "easeInOut"
      }}
    >
      <ellipse cx="70" cy="148" rx="34" ry="8" fill="rgba(15, 23, 42, 0.25)" />
      {/* Cape */}
      <path d="M38 72 L24 134 L116 134 L102 72 Z" fill={gender === 'boy' ? '#ea580c' : '#9333ea'} />
      {/* Tunik */}
      <path d="M44 68 L36 136 L104 136 L96 68 Z" fill={gender === 'boy' ? '#fef3c7' : '#f3e8ff'} stroke="#78350f" strokeWidth="2.5" />
      <rect x="42" y="96" width="56" height="9" rx="3" fill="#92400e" />
      <rect x="65" y="94" width="10" height="13" rx="2" fill="#fbbf24" />
      {/* Tas */}
      <line x1="48" y1="70" x2="94" y2="112" stroke="#78350f" strokeWidth="5" />
      <rect x="84" y="102" width="22" height="16" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
      {/* Kepala */}
      <circle cx="70" cy="46" r="24" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.5" />

      {gender === 'boy' ? (
        <>
          <path d="M44 40 Q44 16 70 16 Q96 16 96 40 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
          <path d="M43 36 Q70 43 97 36" fill="none" stroke="#fef3c7" strokeWidth="4" />
          <circle cx="70" cy="24" r="4.5" fill="#ef4444" />
        </>
      ) : (
        <>
          <path d="M42 46 Q42 15 70 15 Q98 15 98 46 L104 82 L36 82 Z" fill="#a855f7" stroke="#581c87" strokeWidth="2.5" />
          <circle cx="70" cy="47" r="20" fill="#fed7aa" />
          <path d="M50 35 Q70 25 90 35" fill="none" stroke="#fbbf24" strokeWidth="3.5" />
        </>
      )}

      {/* Mata Berkedip */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ repeat: Infinity, duration: 3.2, times: [0, 0.48, 0.5, 0.52, 1] }}
        style={{ originY: '46px' }}
      >
        <circle cx="62" cy="46" r="3.3" fill="#1e293b" />
        <circle cx="78" cy="46" r="3.3" fill="#1e293b" />
        <circle cx="63" cy="45" r="1.1" fill="#ffffff" />
        <circle cx="79" cy="45" r="1.1" fill="#ffffff" />
      </motion.g>

      <circle cx="56" cy="52" r="3.2" fill="#fda4af" opacity="0.8" />
      <circle cx="84" cy="52" r="3.2" fill="#fda4af" opacity="0.8" />

      {mood === 'happy' ? (
        <path d="M63 54 Q70 62 77 54" fill="none" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M64 58 Q70 52 76 58" fill="none" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
      )}

      {/* Tangan Kompas */}
      <motion.g
        animate={{ rotate: [-10, 14, -10] }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        style={{ originX: '98px', originY: '75px' }}
      >
        <circle cx="110" cy="84" r="6" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
        <circle cx="114" cy="78" r="7.5" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
      </motion.g>
    </motion.svg>
  );
}

// 2. KARAKTER SAINGAN / RIVAL RACER (FARIS AL-MUTANAFIS)
export function RivalSprite({ isRunning = true, className = 'w-16 h-20' }) {
  return (
    <motion.svg
      viewBox="0 0 140 160"
      className={className}
      animate={
        isRunning
          ? { y: [0, -10, 0], rotate: [-4, 7, -4] }
          : { y: [0, -3, 0] }
      }
      transition={{
        repeat: Infinity,
        duration: 0.35,
        ease: "easeInOut"
      }}
    >
      <ellipse cx="70" cy="148" rx="34" ry="8" fill="rgba(15, 23, 42, 0.3)" />
      {/* Jubah Rival Merah Crimson & Emas */}
      <path d="M36 70 L20 134 L120 134 L104 70 Z" fill="#991b1b" />
      <path d="M44 68 L36 136 L104 136 L96 68 Z" fill="#dc2626" stroke="#450a0a" strokeWidth="2.5" />
      <rect x="42" y="96" width="56" height="9" rx="3" fill="#fbbf24" />
      {/* Kepala */}
      <circle cx="70" cy="46" r="24" fill="#fed7aa" stroke="#7f1d1d" strokeWidth="2.5" />
      {/* Sorban Hitam-Emas Kompetitif */}
      <path d="M42 40 Q42 14 70 14 Q98 14 98 40 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
      <path d="M42 35 Q70 43 98 35" fill="none" stroke="#fbbf24" strokeWidth="4" />
      <circle cx="70" cy="23" r="5" fill="#ef4444" />

      {/* Alis Kompetitif */}
      <line x1="55" y1="40" x2="66" y2="43" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="85" y1="40" x2="74" y2="43" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />

      <circle cx="62" cy="47" r="3.3" fill="#1e293b" />
      <circle cx="78" cy="47" r="3.3" fill="#1e293b" />
      {/* Senyum Tantangan */}
      <path d="M62 55 Q72 61 79 53" fill="none" stroke="#7f1d1d" strokeWidth="2.8" strokeLinecap="round" />
    </motion.svg>
  );
}

// 3. KARAKTER PENJAGA PULAU (GUARDIAN NPC SPRITES)
export function GuardianCharacter({ type = 'istima', isTalking = false, mood = 'neutral', className = 'w-28 h-28' }) {
  const configs = {
    istima: { robe: '#0284c7', turban: '#e0f2fe', accent: '#38bdf8', beard: '#e2e8f0', isFemale: false },
    kalam: { robe: '#059669', turban: '#fef3c7', accent: '#fbbf24', beard: '#334155', isFemale: false },
    qiraah: { robe: '#d97706', turban: '#fef3c7', accent: '#f59e0b', beard: '', isFemale: true },
    kitabah: { robe: '#6d28d9', turban: '#ede9fe', accent: '#c084fc', beard: '#cbd5e1', isFemale: false },
  };
  const cfg = configs[type] || configs.istima;

  return (
    <motion.svg
      viewBox="0 0 140 150"
      className={className}
      animate={isTalking ? { y: [0, -6, 0], scale: [1, 1.04, 1] } : { y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: isTalking ? 0.42 : 2.4, ease: "easeInOut" }}
    >
      <ellipse cx="70" cy="140" rx="38" ry="8" fill="rgba(15,23,42,0.2)" />
      <path d="M34 66 L24 134 L116 134 L106 66 Z" fill={cfg.robe} stroke="#1e293b" strokeWidth="2.5" />
      <path d="M58 66 L70 134 L82 66 Z" fill={cfg.accent} opacity="0.4" />
      <circle cx="70" cy="46" r="24" fill="#fed7aa" stroke="#7c2d12" strokeWidth="2.5" />

      {cfg.isFemale ? (
        <>
          <path d="M40 46 Q40 14 70 14 Q100 14 100 46 L108 92 L32 92 Z" fill={cfg.robe} stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="70" cy="48" r="20" fill="#fed7aa" />
          <path d="M48 34 Q70 24 92 34" fill="none" stroke="#fbbf24" strokeWidth="3.5" />
        </>
      ) : (
        <>
          <path d="M42 40 Q42 12 70 12 Q98 12 98 40 Z" fill={cfg.turban} stroke="#1e293b" strokeWidth="2.5" />
          <path d="M42 32 Q70 40 98 32" fill="none" stroke={cfg.accent} strokeWidth="4" />
          <circle cx="70" cy="21" r="5" fill="#fbbf24" />
          <path d="M50 52 Q70 78 90 52 Q70 62 50 52 Z" fill={cfg.beard} />
        </>
      )}

      <circle cx="61" cy="44" r="3" fill="#0f172a" />
      <circle cx="79" cy="44" r="3" fill="#0f172a" />

      {isTalking ? (
        <motion.ellipse
          cx="70"
          cy="55"
          rx="5"
          ry="4"
          fill="#991b1b"
          animate={{ ry: [1.5, 5.5, 2, 4.5, 1.5] }}
          transition={{ repeat: Infinity, duration: 0.32 }}
        />
      ) : mood === 'sad' ? (
        <path d="M64 57 Q70 52 76 57" fill="none" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M63 54 Q70 60 77 54" fill="none" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" />
      )}
    </motion.svg>
  );
}

// 4. ILUSTRASI PULAU ARSITEKTUR ARAB
export function IslandArtwork({ type = 'istima', isCompleted = false }) {
  if (type === 'istima') {
    return (
      <svg viewBox="0 0 220 130" className="w-full h-32">
        <ellipse cx="110" cy="112" rx="95" ry="16" fill="#0284c7" opacity="0.35" />
        <path d="M25 108 Q55 50 95 108 Z" fill="#38bdf8" />
        <path d="M115 108 Q160 40 195 108 Z" fill="#0284c7" />
        <path d="M75 95 Q110 75 145 95" fill="none" stroke="#fef08a" strokeWidth="7" strokeDasharray="10 4" />
        <rect x="145" y="45" width="18" height="45" fill="#f8fafc" rx="2" />
        <path d="M142 45 Q154 25 166 45 Z" fill="#fbbf24" />
        {isCompleted && <circle cx="154" cy="22" r="8" fill="#10b981" stroke="#fff" strokeWidth="2" />}
      </svg>
    );
  }
  if (type === 'kalam') {
    return (
      <svg viewBox="0 0 220 130" className="w-full h-32">
        <ellipse cx="110" cy="112" rx="95" ry="16" fill="#059669" opacity="0.35" />
        <path d="M75 85 Q110 30 145 85 Z" fill="#fbbf24" />
        <rect x="65" y="85" width="90" height="25" rx="4" fill="#fef3c7" />
        <path d="M100 110 L100 94 Q110 86 120 94 L120 110 Z" fill="#065f46" />
        <path d="M30 92 L48 76 L66 92 Z" fill="#f43f5e" />
        <rect x="34" y="92" width="28" height="18" fill="#fde68a" />
        <path d="M154 92 L172 76 L190 92 Z" fill="#f97316" />
        <rect x="158" y="92" width="28" height="18" fill="#fde68a" />
      </svg>
    );
  }
  if (type === 'qiraah') {
    return (
      <svg viewBox="0 0 220 130" className="w-full h-32">
        <ellipse cx="110" cy="112" rx="95" ry="16" fill="#d97706" opacity="0.35" />
        <rect x="55" y="55" width="110" height="55" rx="6" fill="#fffbeb" />
        <path d="M50 55 Q110 20 170 55 Z" fill="#ea580c" />
        <rect x="68" y="65" width="10" height="45" fill="#fde68a" />
        <rect x="105" y="65" width="10" height="45" fill="#fde68a" />
        <rect x="142" y="65" width="10" height="45" fill="#fde68a" />
        <path d="M88 45 Q110 52 132 45 L132 62 Q110 68 88 62 Z" fill="#fef08a" stroke="#78350f" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 130" className="w-full h-32">
      <ellipse cx="110" cy="112" rx="95" ry="16" fill="#7c3aed" opacity="0.35" />
      <rect x="88" y="34" width="44" height="76" rx="4" fill="#ede9fe" />
      <path d="M84 34 L110 12 L136 34 Z" fill="#fbbf24" />
      <rect x="97" y="50" width="26" height="36" rx="3" fill="#4c1d95" />
      <line x1="102" y1="60" x2="118" y2="60" stroke="#a78bfa" strokeWidth="2.5" />
      <line x1="102" y1="68" x2="118" y2="68" stroke="#a78bfa" strokeWidth="2.5" />
      <line x1="102" y1="76" x2="114" y2="76" stroke="#fbbf24" strokeWidth="2.5" />
      <rect x="56" y="74" width="32" height="36" fill="#ddd6fe" />
      <rect x="132" y="74" width="32" height="36" fill="#ddd6fe" />
    </svg>
  );
}
