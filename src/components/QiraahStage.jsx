import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CheckCircle2, XCircle, ArrowRight, Flame, Sparkles } from 'lucide-react';
import { QIRAAH_QUESTIONS, QUIZIZZ_OPTION_THEMES } from '../data/gameData';
import AdventureRaceTrack from './AdventureRaceTrack';

export default function QiraahStage({ gender, playerName, onComplete, onLoseHeart, addVocab }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [activeWord, setActiveWord] = useState(null);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [xpPopup, setXpPopup] = useState(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [rivalProgress, setRivalProgress] = useState(8);
  const [isBoosting, setIsBoosting] = useState(false);

  const q = QIRAAH_QUESTIONS[currentIdx];
  const playerProgress = ((currentIdx + (selected === q.correctIndex ? 1 : 0)) / QIRAAH_QUESTIONS.length) * 100;

  const handleRivalTick = useCallback(() => {
    setRivalProgress((prev) => (prev >= 94 ? 94 : prev + 1.3));
  }, []);

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    addVocab(q.vocab);
    if (idx === q.correctIndex) {
      const nextStreak = streak + 1;
      const raceBonus = playerProgress + 33 >= rivalProgress ? 15 : 0;
      const gained = 30 + nextStreak * 5 + raceBonus;
      setStreak(nextStreak);
      setScore((s) => s + gained);
      setIsBoosting(true);
      setTimeout(() => setIsBoosting(false), 1200);
      setXpPopup(`+${gained} XP ${raceBonus ? '⚡ Unggul Balap!' : ''}`);
      setTimeout(() => setXpPopup(null), 1400);
    } else {
      setStreak(0);
      setShakeKey((k) => k + 1);
      onLoseHeart();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QIRAAH_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setActiveWord(null);
    } else {
      onComplete(score);
    }
  };

  return (
    <motion.div
      key={shakeKey}
      animate={shakeKey > 0 ? { x: [0, -12, 12, -10, 10, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 overflow-hidden max-w-4xl mx-auto relative"
    >
      <AnimatePresence>
        {xpPopup && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.7 }}
            animate={{ opacity: 1, y: -30, scale: 1.15 }}
            exit={{ opacity: 0, y: -60 }}
            className="fixed top-28 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 font-black px-5 py-2 rounded-full shadow-2xl border-2 border-white flex items-center gap-1.5 text-base sm:text-lg"
          >
            <Sparkles className="w-5 h-5" /> {xpPopup}
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUIZIZZ TOP PROGRESS BAR */}
      <div className="bg-indigo-950 px-5 py-3 flex items-center justify-between gap-4">
        <span className="text-xs font-extrabold text-amber-300 whitespace-nowrap">
          Etape Gurun {currentIdx + 1}/{QIRAAH_QUESTIONS.length}
        </span>
        <div className="flex-1 h-3.5 bg-indigo-900 rounded-full overflow-hidden p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${playerProgress}%` }}
            transition={{ type: "spring", stiffness: 120 }}
          />
        </div>
        {streak > 0 && (
          <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-rose-600 text-white text-xs font-black px-3 py-1 rounded-full shadow">
            <Flame className="w-4 h-4 fill-yellow-300 text-yellow-200" /> {streak}x Streak!
          </div>
        )}
      </div>

      {/* ANIMATED DESERT RUNNING RACE TRACK WITH RIVAL */}
      <AdventureRaceTrack
        terrain="desert"
        gender={gender}
        playerName={playerName}
        playerProgress={playerProgress}
        rivalProgress={rivalProgress}
        onRivalTick={handleRivalTick}
        isPaused={selected !== null}
        isBoosting={isBoosting}
      />

      <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 to-amber-50/40">
        <div className="flex justify-end mb-3">
          <span className="text-xs font-extrabold bg-amber-100 text-amber-950 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-orange-600" /> Sentuh kata Arab untuk kamus instan
          </span>
        </div>

        {/* Interactive Parchment */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 mb-6 shadow-inner">
          <h4 className="text-center font-extrabold text-amber-950 text-lg mb-4 border-b border-amber-200 pb-2">
            📜 {q.title}
          </h4>

          <div className="arabic-text text-2xl sm:text-3xl text-slate-900 flex flex-wrap gap-x-2.5 gap-y-2 justify-start" dir="rtl">
            {q.passageWords.map((wordObj, idx) => (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveWord(wordObj)}
                className={`px-2.5 py-0.5 rounded-xl transition-colors cursor-pointer ${
                  activeWord?.ar === wordObj.ar
                    ? 'bg-orange-500 text-white font-bold shadow'
                    : 'hover:bg-amber-200/80'
                }`}
              >
                {wordObj.ar}
              </motion.button>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-amber-200 min-h-[44px] flex items-center justify-between text-sm">
            {activeWord ? (
              <div className="flex items-center gap-2 text-amber-950">
                <span className="font-arabic text-xl font-bold bg-amber-200 px-3 py-0.5 rounded-lg">
                  {activeWord.ar}
                </span>
                <span>=</span>
                <span className="font-extrabold">{activeWord.id}</span>
              </div>
            ) : (
              <span className="text-xs text-amber-700 italic">
                Klik kata mana saja pada manuskrip di atas untuk melihat artinya.
              </span>
            )}
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-4 text-center">{q.question}</h3>

        {/* COLORFUL QUIZIZZ-STYLE 4 OPTION TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {q.options.map((opt, idx) => {
            const theme = QUIZIZZ_OPTION_THEMES[idx % QUIZIZZ_OPTION_THEMES.length];
            let tileClass = theme.idle;

            if (selected !== null) {
              if (idx === q.correctIndex) {
                tileClass = "bg-emerald-500 border-emerald-700 text-white shadow-[0_5px_0_rgb(4,120,87)] ring-4 ring-emerald-300";
              } else if (idx === selected) {
                tileClass = "bg-rose-600 border-rose-800 text-white shadow-[0_5px_0_rgb(159,18,57)]";
              } else {
                tileClass = "bg-slate-200 border-slate-300 text-slate-400 opacity-50";
              }
            }

            return (
              <motion.button
                key={idx}
                whileHover={selected === null ? { scale: 1.02, y: -2 } : {}}
                whileTap={selected === null ? { scale: 0.97, y: 3 } : {}}
                onClick={() => handleSelect(idx)}
                disabled={selected !== null}
                className={`btn-3d w-full text-left p-4 rounded-2xl border-2 font-bold transition-all flex items-center justify-between gap-3 ${tileClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-black/20 flex items-center justify-center font-arabic text-lg font-bold shrink-0">
                    {theme.label}
                  </span>
                  <span className="text-sm sm:text-base">{opt}</span>
                </div>
                {selected !== null && idx === q.correctIndex && <CheckCircle2 className="w-6 h-6 text-white shrink-0" />}
                {selected === idx && idx !== q.correctIndex && <XCircle className="w-6 h-6 text-white shrink-0" />}
              </motion.button>
            );
          })}
        </div>

        {selected !== null && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="btn-3d flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-extrabold rounded-2xl border-b-4 border-orange-800 shadow-lg transition"
            >
              {currentIdx + 1 < QIRAAH_QUESTIONS.length ? "Berlari ke Manuskrip Berikutnya" : "Klaim Kunci Permata"}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
