import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Compass,
  Heart,
  Coins,
  KeyRound,
  BookMarked,
  Award,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  MapPin,
  Star
} from 'lucide-react';
import { ISLANDS } from './data/gameData';
import { AdventurerSprite, IslandArtwork } from './components/GameIllustrations';
import IstimaStage from './components/IstimaStage';
import KalamStage from './components/KalamStage';
import QiraahStage from './components/QiraahStage';
import KitabahStage from './components/KitabahStage';

const INITIAL_STATE = {
  playerName: '',
  gender: 'boy',
  started: false,
  hearts: 3,
  coins: 50,
  score: 0,
  completedIslands: [],
  vocabBook: []
};

const FLOATING_ARABIC_PARTICLES = [
  { char: 'أ', x: '8%', y: '18%', delay: 0, color: 'text-amber-300' },
  { char: 'ب', x: '88%', y: '22%', delay: 0.6, color: 'text-cyan-300' },
  { char: 'ق', x: '14%', y: '74%', delay: 1.2, color: 'text-emerald-300' },
  { char: 'ض', x: '85%', y: '72%', delay: 0.9, color: 'text-fuchsia-300' },
  { char: 'ع', x: '24%', y: '12%', delay: 1.5, color: 'text-rose-300' },
  { char: 'م', x: '76%', y: '14%', delay: 0.3, color: 'text-yellow-300' }
];

export default function App() {
  const [gameState, setGameState] = useState(() => {
    const saved = localStorage.getItem('rihlah_alfusha_v5_save');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  const [nameInput, setNameInput] = useState('');
  const [selectedGender, setSelectedGender] = useState('boy');
  const [activeIsland, setActiveIsland] = useState(null);
  const [showVocabModal, setShowVocabModal] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    localStorage.setItem('rihlah_alfusha_v5_save', JSON.stringify(gameState));
  }, [gameState]);

  const triggerVictoryConfetti = () => {
    confetti({
      particleCount: 130,
      spread: 85,
      origin: { y: 0.6 }
    });
  };

  const handleStartGame = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    triggerVictoryConfetti();
    setGameState({
      ...INITIAL_STATE,
      playerName: nameInput.trim(),
      gender: selectedGender,
      started: true
    });
  };

  const handleResetGame = () => {
    if (window.confirm("Ulangi petualangan dari awal? Semua kunci dan skor akan direset.")) {
      localStorage.removeItem('rihlah_alfusha_v5_save');
      setGameState(INITIAL_STATE);
      setActiveIsland(null);
      setShowCertificate(false);
    }
  };

  const handleLoseHeart = () => {
    setGameState((prev) => {
      const nextHearts = prev.hearts - 1;
      if (nextHearts <= 0) {
        alert("Nyawa habis! Syekh penjaga mengembalikanmu ke peta pulau untuk memulihkan tenaga.");
        setActiveIsland(null);
        return { ...prev, hearts: 3 };
      }
      return { ...prev, hearts: nextHearts };
    });
  };

  const spendCoins = (amount) => {
    if (gameState.coins < amount) return false;
    setGameState((prev) => ({ ...prev, coins: prev.coins - amount }));
    return true;
  };

  const addVocab = (vocabItem) => {
    if (!vocabItem) return;
    setGameState((prev) => {
      const exists = prev.vocabBook.some((v) => v.arabic === vocabItem.arabic);
      if (exists) return prev;
      return { ...prev, vocabBook: [...prev.vocabBook, vocabItem] };
    });
  };

  const handleCompleteIsland = (islandId, earnedScore) => {
    triggerVictoryConfetti();
    setGameState((prev) => {
      const alreadyDone = prev.completedIslands.includes(islandId);
      const updatedCompleted = alreadyDone
        ? prev.completedIslands
        : [...prev.completedIslands, islandId];
      return {
        ...prev,
        hearts: 3,
        coins: prev.coins + 30,
        score: prev.score + earnedScore,
        completedIslands: updatedCompleted
      };
    });
    setActiveIsland(null);
  };

  // =========================================================================
  // 1. RICHLY ANIMATED HERO LANDING SCREEN
  // =========================================================================
  if (!gameState.started) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-amber-700 flex items-center justify-center p-4 relative overflow-hidden select-none">
        <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="840" cy="95" r="95" fill="url(#moonGlow)" />
          <circle cx="840" cy="95" r="38" fill="#fef08a" />
          <circle cx="857" cy="85" r="33" fill="#2e1065" />

          {[
            [120, 70, 4], [260, 120, 3], [430, 55, 4.5], [610, 95, 3.5],
            [720, 45, 3], [180, 240, 3], [910, 210, 4], [520, 160, 2.5]
          ].map(([cx, cy, r], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#fef9c3"
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
              transition={{ repeat: Infinity, duration: 2.2 + i * 0.3 }}
            />
          ))}
        </svg>

        <svg viewBox="0 0 1200 240" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-44 pointer-events-none">
          <path d="M0,120 Q300,30 650,130 T1200,90 L1200,240 L0,240 Z" fill="#92400e" opacity="0.65" />
          <path d="M0,160 Q420,80 820,165 T1200,130 L1200,240 L0,240 Z" fill="#78350f" />
        </svg>

        {FLOATING_ARABIC_PARTICLES.map((p, idx) => (
          <motion.div
            key={idx}
            style={{ left: p.x, top: p.y }}
            animate={{ y: [0, -18, 0], rotate: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 3.6 + idx * 0.4, delay: p.delay, ease: "easeInOut" }}
            className={`hidden sm:flex absolute w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 items-center justify-center font-arabic text-3xl font-bold ${p.color} shadow-lg pointer-events-none`}
          >
            {p.char}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 210, damping: 18 }}
          className="bg-white/95 backdrop-blur-md max-w-xl w-full rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.45)] border-4 border-amber-400 p-6 sm:p-8 text-center relative z-10"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white text-xs font-extrabold uppercase tracking-wider shadow-md mb-2"
          >
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> Balap Petualangan Bahasa Arab
          </motion.div>

          <p className="arabic-text text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 mb-0.5">
            رِحْلَةُ الْفُصْحَى
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            Rihlah Al-Fusha
          </h1>
          <p className="text-slate-600 text-sm mb-5 leading-relaxed">
            Berlayar menyusuri lautan, berlari melintasi gurun, dan kalahkan sainganmu <strong>Faris</strong> di setiap tantangan!
          </p>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedGender('boy')}
              className={`btn-3d p-3 rounded-2xl border-2 border-b-4 flex flex-col items-center transition ${
                selectedGender === 'boy'
                  ? 'bg-gradient-to-b from-amber-200 to-orange-200 border-amber-600 shadow-lg ring-4 ring-amber-300/60'
                  : 'bg-slate-50 border-slate-200 opacity-75 hover:opacity-100'
              }`}
            >
              <AdventurerSprite gender="boy" isWalking={selectedGender === 'boy'} className="w-24 h-28" />
              <span className="font-black text-sm text-amber-950 mt-1">Thalib (Ikhwan)</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedGender('girl')}
              className={`btn-3d p-3 rounded-2xl border-2 border-b-4 flex flex-col items-center transition ${
                selectedGender === 'girl'
                  ? 'bg-gradient-to-b from-fuchsia-200 to-purple-200 border-purple-600 shadow-lg ring-4 ring-purple-300/60'
                  : 'bg-slate-50 border-slate-200 opacity-75 hover:opacity-100'
              }`}
            >
              <AdventurerSprite gender="girl" isWalking={selectedGender === 'girl'} className="w-24 h-28" />
              <span className="font-black text-sm text-purple-950 mt-1">Thalibah (Akhwat)</span>
            </motion.button>
          </div>

          <form onSubmit={handleStartGame} className="space-y-4">
            <div className="text-left">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950 mb-1.5">
                Nama Petualang
              </label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Ketik nama lengkapmu di sini..."
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 text-slate-900 font-bold focus:outline-none focus:border-fuchsia-500 focus:bg-white transition"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="btn-3d w-full py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white font-black rounded-2xl border-b-4 border-teal-800 shadow-xl text-lg transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" /> MULAI PETUALANGAN SEKARANG
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
  }

  const allKeysCollected = gameState.completedIslands.length === ISLANDS.length;
  const completedCount = gameState.completedIslands.length;
  const currentIslandObj = ISLANDS[Math.min(completedCount, ISLANDS.length - 1)];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-sky-50 to-amber-50 flex flex-col">
      {/* VIBRANT TOP HUD NAVBAR */}
      <header className="bg-indigo-950 text-white sticky top-0 z-30 shadow-lg border-b-4 border-fuchsia-600">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-indigo-950 font-bold shadow">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-black text-sm sm:text-base leading-tight">
                Rihlah Al-Fusha <span className="arabic-text text-amber-300 mr-1">رحلة الفصحى</span>
              </h1>
              <p className="text-xs text-indigo-300 font-semibold">Petualang: {gameState.playerName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="flex items-center gap-1 bg-indigo-900 px-3 py-1.5 rounded-2xl border border-indigo-700">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${
                    i < gameState.hearts ? 'text-rose-500 fill-rose-500' : 'text-indigo-700'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 bg-indigo-900 px-3 py-1.5 rounded-2xl border border-indigo-700 text-amber-300 text-xs sm:text-sm font-extrabold">
              <Coins className="w-4 h-4" />
              <span>{gameState.coins} Dinar</span>
            </div>

            <div className="flex items-center gap-1.5 bg-indigo-900 px-3 py-1.5 rounded-2xl border border-indigo-700 text-emerald-300 text-xs sm:text-sm font-extrabold">
              <KeyRound className="w-4 h-4" />
              <span>{completedCount}/4 Kunci</span>
            </div>

            <button
              onClick={() => setShowVocabModal(true)}
              className="btn-3d flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-3.5 py-1.5 rounded-2xl border-b-2 border-fuchsia-800 text-xs font-extrabold transition"
            >
              <BookMarked className="w-4 h-4" />
              <span className="hidden sm:inline">Kamus Saku</span> ({gameState.vocabBook.length})
            </button>

            <button
              onClick={handleResetGame}
              title="Reset Game"
              className="p-2 text-indigo-300 hover:text-rose-400 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          {activeIsland ? (
            <motion.div
              key={activeIsland}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <button
                onClick={() => setActiveIsland(null)}
                className="btn-3d mb-5 inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-indigo-50 text-indigo-950 font-extrabold rounded-2xl border-2 border-indigo-200 border-b-4 shadow-sm transition text-sm"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali ke Peta Petualangan
              </button>

              {activeIsland === 'istima' && (
                <IstimaStage
                  gender={gameState.gender}
                  playerName={gameState.playerName}
                  coins={gameState.coins}
                  spendCoins={spendCoins}
                  onLoseHeart={handleLoseHeart}
                  addVocab={addVocab}
                  onComplete={(pts) => handleCompleteIsland('istima', pts)}
                />
              )}
              {activeIsland === 'kalam' && (
                <KalamStage
                  gender={gameState.gender}
                  playerName={gameState.playerName}
                  addVocab={addVocab}
                  onComplete={(pts) => handleCompleteIsland('kalam', pts)}
                />
              )}
              {activeIsland === 'qiraah' && (
                <QiraahStage
                  gender={gameState.gender}
                  playerName={gameState.playerName}
                  onLoseHeart={handleLoseHeart}
                  addVocab={addVocab}
                  onComplete={(pts) => handleCompleteIsland('qiraah', pts)}
                />
              )}
              {activeIsland === 'kitabah' && (
                <KitabahStage
                  gender={gameState.gender}
                  playerName={gameState.playerName}
                  onLoseHeart={handleLoseHeart}
                  addVocab={addVocab}
                  onComplete={(pts) => handleCompleteIsland('kitabah', pts)}
                />
              )}
            </motion.div>
          ) : (
            <motion.div key="map-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {allKeysCollected && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mb-6 bg-gradient-to-r from-amber-400 via-orange-500 to-fuchsia-600 text-white rounded-3xl p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border-4 border-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow">
                      <Award className="w-8 h-8 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black">Mabruk! Gerbang Dar Al-Hikmah Terbuka!</h2>
                      <p className="text-sm font-semibold text-amber-100">
                        Keempat Kunci Maharah telah terkumpul. Total Skor Anda: <strong>{gameState.score} XP</strong>.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      triggerVictoryConfetti();
                      setShowCertificate(true);
                    }}
                    className="btn-3d px-6 py-3 bg-indigo-950 hover:bg-indigo-900 text-amber-300 font-extrabold rounded-2xl border-b-4 border-black shadow-lg transition shrink-0"
                  >
                    Lihat Sertifikat Kelulusan
                  </button>
                </motion.div>
              )}

              {/* INTERACTIVE ILLUSTRATED ADVENTURE WORLD MAP */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-indigo-900 mb-8 relative bg-gradient-to-b from-sky-400 via-cyan-300 to-blue-600 h-[340px] sm:h-[400px] select-none">
                <svg viewBox="0 0 800 120" className="absolute top-2 left-0 w-full opacity-85 animate-cloud pointer-events-none">
                  <g fill="#ffffff">
                    <circle cx="110" cy="40" r="22" />
                    <circle cx="135" cy="36" r="28" />
                    <circle cx="162" cy="42" r="20" />
                    <circle cx="540" cy="32" r="20" />
                    <circle cx="568" cy="28" r="26" />
                    <circle cx="595" cy="34" r="18" />
                  </g>
                </svg>

                <svg viewBox="0 0 1200 200" className="absolute bottom-0 left-0 w-[110%] opacity-40 animate-wave pointer-events-none">
                  <path
                    d="M0,100 Q150,70 300,100 T600,100 T900,100 T1200,100 L1200,200 L0,200 Z"
                    fill="#1e3a8a"
                  />
                </svg>

                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                  <path
                    d="M 14 64 Q 26 42, 38 36 T 64 62 T 86 32"
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth="1.4"
                    strokeDasharray="2 2"
                  />
                </svg>

                <div className="absolute top-4 left-4 bg-indigo-950/85 backdrop-blur-sm text-white px-4 py-2 rounded-2xl border-2 border-amber-400 z-20 shadow">
                  <p className="text-xs font-black text-amber-300 uppercase tracking-wider">
                    🗺️ Peta Dunia Jazirah Al-Fusha
                  </p>
                  <p className="text-[11px] text-indigo-100">Klik pulau mana saja untuk balapan & mulai kuis!</p>
                </div>

                {ISLANDS.map((isl) => {
                  const isDone = gameState.completedIslands.includes(isl.id);
                  return (
                    <motion.button
                      key={isl.id}
                      whileHover={{ scale: 1.09 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveIsland(isl.id)}
                      style={{ left: `${isl.mapPos.x}%`, top: `${isl.mapPos.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center group cursor-pointer"
                    >
                      <div className="w-24 sm:w-32 drop-shadow-xl">
                        <IslandArtwork type={isl.id} isCompleted={isDone} />
                      </div>
                      <span
                        className={`-mt-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-black shadow-md border-2 flex items-center gap-1 transition ${
                          isDone
                            ? 'bg-emerald-500 text-white border-white'
                            : 'bg-white text-indigo-950 border-amber-400 group-hover:bg-amber-400'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <MapPin className="w-3.5 h-3.5 text-rose-600" />}
                        {isl.title}
                      </span>
                    </motion.button>
                  );
                })}

                <motion.div
                  className="absolute z-20 pointer-events-none -translate-x-1/2 -translate-y-full"
                  animate={{
                    left: `${currentIslandObj.mapPos.x}%`,
                    top: `${currentIslandObj.mapPos.y - 4}%`
                  }}
                  transition={{ type: "spring", stiffness: 65, damping: 14 }}
                >
                  <div className="flex flex-col items-center">
                    <span className="bg-amber-400 text-indigo-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow border border-white mb-0.5 whitespace-nowrap">
                      {gameState.playerName}
                    </span>
                    <AdventurerSprite gender={gameState.gender} isWalking={true} className="w-14 h-16 sm:w-16 sm:h-20 drop-shadow-lg" />
                  </div>
                </motion.div>
              </div>

              {/* 4 VIBRANT ISLAND CARDS BELOW MAP */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ISLANDS.map((island) => {
                  const isDone = gameState.completedIslands.includes(island.id);
                  return (
                    <motion.div
                      key={island.id}
                      whileHover={{ y: -5 }}
                      className="bg-white rounded-3xl shadow-lg hover:shadow-2xl border-2 border-indigo-100 overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className={`bg-gradient-to-r ${island.color} p-5 text-white flex items-center justify-between gap-4`}>
                          <div>
                            <span className="px-3 py-1 bg-black/25 rounded-full text-xs font-extrabold">
                              {island.maharah}
                            </span>
                            <p className="arabic-text text-3xl font-bold mt-2">{island.arabicTitle}</p>
                            <h3 className="text-xl font-black">{island.title}</h3>
                          </div>
                          <div className="w-28 shrink-0">
                            <IslandArtwork type={island.id} isCompleted={isDone} />
                          </div>
                        </div>

                        <div className="p-5">
                          <p className="text-xs font-extrabold text-indigo-500 uppercase tracking-wider mb-1">
                            Penjaga Wilayah: {island.guardian}
                          </p>
                          <p className="text-slate-600 text-sm leading-relaxed">{island.description}</p>
                        </div>
                      </div>

                      <div className="px-5 pb-5">
                        <button
                          onClick={() => setActiveIsland(island.id)}
                          className={`btn-3d w-full py-3.5 rounded-2xl font-extrabold text-white border-b-4 shadow transition ${
                            isDone
                              ? 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700'
                              : 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 border-indigo-900'
                          }`}
                        >
                          {isDone ? "✓ Kunci Diraih (Balapan Lagi)" : "Masuki Wilayah & Mulai Balapan"}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* VOCABULARY POCKET MODAL */}
      {showVocabModal && (
        <div className="fixed inset-0 bg-indigo-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-fuchsia-400">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h3 className="font-black text-lg text-indigo-950 flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-fuchsia-600" /> Al-Qamus Al-Jaib (Kamus Saku)
              </h3>
              <button onClick={() => setShowVocabModal(false)} className="text-sm font-bold text-slate-400 hover:text-slate-700">
                Tutup
              </button>
            </div>
            {gameState.vocabBook.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">
                Belum ada kosakata tersimpan. Selesaikan tantangan di setiap pulau untuk mengumpulkan mufradat baru!
              </p>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y">
                {gameState.vocabBook.map((v, i) => (
                  <div key={i} className="py-3 flex items-center justify-between">
                    <span className="font-bold text-slate-700">{v.meaning}</span>
                    <span className="arabic-text text-2xl font-bold text-fuchsia-900">{v.arabic}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CERTIFICATE MODAL */}
      {showCertificate && (
        <div className="fixed inset-0 bg-indigo-950/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-amber-50 border-8 border-double border-amber-500 rounded-3xl max-w-2xl w-full p-8 text-center shadow-2xl">
            <p className="arabic-text text-3xl font-bold text-amber-800 mb-1">شَهَادَةُ التَّقْدِيرِ</p>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-widest mb-4">
              Sertifikat Kelulusan Rihlah
            </h2>
            <p className="text-sm text-slate-600 mb-2">Diberikan kepada Petualang Bahasa Arab:</p>
            <p className="text-3xl font-black text-fuchsia-900 underline decoration-amber-400 mb-4">
              {gameState.playerName}
            </p>
            <p className="text-sm text-slate-700 max-w-md mx-auto mb-6 leading-relaxed">
              Telah berhasil menaklukkan keempat pulau di <strong>Jazirah Al-Fusha</strong> (Istima', Kalam, Qira'ah, dan Kitabah) dengan predikat <strong>MUMTAZ (مُمْتَاز)</strong> dan total perolehan <strong>{gameState.score} XP</strong>.
            </p>
            <div className="flex justify-center gap-3">
              <button onClick={() => window.print()} className="btn-3d px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-indigo-950 font-extrabold rounded-xl border-b-4 border-amber-700 shadow">
                Cetak / Simpan PDF
              </button>
              <button onClick={() => setShowCertificate(false)} className="btn-3d px-6 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold rounded-xl border-b-4 border-slate-400">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
