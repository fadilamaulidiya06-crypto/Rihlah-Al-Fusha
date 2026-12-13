import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, HelpCircle, CheckCircle2, XCircle, ArrowRight, Flame, Sparkles } from 'lucide-react';
import { ISTIMA_QUESTIONS, QUIZIZZ_OPTION_THEMES } from '../data/gameData';
import AdventureRaceTrack from './AdventureRaceTrack';

export default function IstimaStage({ gender, playerName, onComplete, onLoseHeart, coins, spendCoins, addVocab }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [xpPopup, setXpPopup] = useState(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [rivalProgress, setRivalProgress] = useState(8);
  const [isBoosting, setIsBoosting] = useState(false);

  const q = ISTIMA_QUESTIONS[currentIdx];
  const playerProgress = ((currentIdx + (selected === q.correctIndex ? 1 : 0)) / ISTIMA_QUESTIONS.length) * 100;

  const handleRivalTick = useCallback(() => {
    setRivalProgress((prev) => (prev >= 94 ? 94 : prev + 1.3));
  }, []);

  const speakArabic = (rate = 0.85) => {
    if (!('speechSynthesis' in window)) {
      alert("Browser Anda tidak mendukung Text-to-Speech otomatis. Gunakan petunjuk teks.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(q.audioText);
    utterance.lang = 'ar-SA';
    utterance.rate = rate;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    addVocab(q.vocab);
    if (idx === q.correctIndex) {
      const nextStreak = streak + 1;
      const raceBonus = playerProgress + 25 >= rivalProgress ? 15 : 0;
      const gained = 25 + nextStreak * 5 + raceBonus;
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
    if (currentIdx + 1 < ISTIMA_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    } else {
      onComplete(score);
    }
  };

  const handleBuyHint = () => {
    if (showHint) return;
    if (spendCoins(10)) {
      setShowHint(true);
    } else {
      alert("Koin Dinar tidak cukup (butuh 10 Dinar)!");
    }
  };

  return (
    <motion.div
      key={shakeKey}
      animate={shakeKey > 0 ? { x: [0, -12, 12, -10, 10, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl shadow-2xl border-4 border-sky-400 overflow-hidden max-w-4xl mx-auto relative"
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
        <span className="text-xs font-extrabold text-sky-300 whitespace-nowrap">
          Etape Laut {currentIdx + 1}/{ISTIMA_QUESTIONS.length}
        </span>
        <div className="flex-1 h-3.5 bg-indigo-900 rounded-full overflow-hidden p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${playerProgress}%` }}
            transition={{ type: "spring", stiffness: 120 }}
          />
        </div>
        {streak > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-rose-600 text-white text-xs font-black px-3 py-1 rounded-full shadow"
          >
            <Flame className="w-4 h-4 fill-yellow-300 text-yellow-200" /> {streak}x Streak!
          </motion.div>
        )}
      </div>

      {/* ANIMATED OCEAN SAILING RACE TRACK WITH RIVAL */}
      <AdventureRaceTrack
        terrain="ocean"
        gender={gender}
        playerName={playerName}
        playerProgress={playerProgress}
        rivalProgress={rivalProgress}
        onRivalTick={handleRivalTick}
        isPaused={selected !== null}
        isBoosting={isBoosting}
      />

      <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 to-sky-50/50">
        {/* Scene Badge & Hint Button */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold bg-sky-100 text-sky-900 px-3.5 py-1.5 rounded-full">
            <span className="text-lg">{q.sceneEmoji}</span> {q.sceneLabel}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBuyHint}
            disabled={showHint}
            className="flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-amber-400 text-amber-950 shadow-sm hover:bg-amber-300 disabled:opacity-50 transition"
          >
            <HelpCircle className="w-4 h-4" />
            {showHint ? "Petunjuk Terbuka" : "Power-Up Petunjuk (10 Dinar)"}
          </motion.button>
        </div>

        {/* Audio Strip */}
        <div className="bg-white border-2 border-sky-200 rounded-2xl p-4 text-center mb-6 shadow-sm">
          <div className="flex justify-center items-end gap-1.5 h-5 mb-3">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((bar) => (
              <motion.div
                key={bar}
                className="w-1.5 bg-gradient-to-t from-sky-500 to-cyan-400 rounded-full"
                animate={isSpeaking ? { height: [5, 22, 8, 22, 6] } : { height: 5 }}
                transition={{ repeat: isSpeaking ? Infinity : 0, duration: 0.45 + bar * 0.06 }}
              />
            ))}
          </div>

          <div className="flex justify-center gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => speakArabic(0.85)}
              className="btn-3d flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-white bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 shadow-md transition"
            >
              <Volume2 className="w-5 h-5" />
              {isSpeaking ? "Syekh Sedang Berbicara..." : "Dengarkan Suara Syekh"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => speakArabic(0.55)}
              className="btn-3d flex items-center gap-2 px-4 py-3 rounded-2xl font-bold bg-amber-100 text-amber-900 border-b-4 border-amber-300 hover:bg-amber-200 transition text-sm"
            >
              🐢 Versi Lambat
            </motion.button>
          </div>

          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3 p-3 bg-amber-100 border-2 border-amber-300 rounded-xl text-xs text-amber-950 font-semibold"
              >
                💡 <strong>Petunjuk:</strong> {q.hint}
              </motion.div>
            )}
          </AnimatePresence>

          {selected !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 pt-3 border-t border-sky-100">
              <p className="arabic-text text-2xl font-bold text-indigo-950">{q.audioText}</p>
            </motion.div>
          )}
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
              className="btn-3d flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold rounded-2xl border-b-4 border-emerald-800 shadow-lg transition"
            >
              {currentIdx + 1 < ISTIMA_QUESTIONS.length ? "Pacu Kapal ke Soal Berikutnya" : "Klaim Kunci Permata"}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
