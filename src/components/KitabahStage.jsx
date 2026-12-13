import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';
import { KITABAH_QUESTIONS } from '../data/gameData';
import ArabicKeyboard from './ArabicKeyboard';
import AdventureRaceTrack from './AdventureRaceTrack';

export default function KitabahStage({ gender, playerName, onComplete, onLoseHeart, addVocab }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedWords, setSelectedWords] = useState([]);
  const [typedText, setTypedText] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [rivalProgress, setRivalProgress] = useState(8);
  const [isBoosting, setIsBoosting] = useState(false);

  const q = KITABAH_QUESTIONS[currentIdx];
  const playerProgress = ((currentIdx + (isCorrect === true ? 1 : 0)) / KITABAH_QUESTIONS.length) * 100;

  const handleRivalTick = useCallback(() => {
    setRivalProgress((prev) => (prev >= 94 ? 94 : prev + 1.2));
  }, []);

  const toggleWord = (word) => {
    if (isCorrect === true) return;
    setIsCorrect(null);
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter((w) => w !== word));
    } else {
      setSelectedWords([...selectedWords, word]);
    }
  };

  const normalizeArabic = (str) =>
    str.replace(/[\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').trim();

  const checkAnswer = () => {
    if (q.type === 'arrange') {
      const valid = JSON.stringify(selectedWords) === JSON.stringify(q.correctOrder);
      if (valid) {
        setIsCorrect(true);
        setIsBoosting(true);
        setTimeout(() => setIsBoosting(false), 1200);
        addVocab(q.vocab);
      } else {
        setIsCorrect(false);
        setShakeKey((k) => k + 1);
        onLoseHeart();
      }
    } else {
      const valid = normalizeArabic(typedText) === normalizeArabic(q.targetAnswer);
      if (valid) {
        setIsCorrect(true);
        setIsBoosting(true);
        setTimeout(() => setIsBoosting(false), 1200);
        addVocab(q.vocab);
      } else {
        setIsCorrect(false);
        setShakeKey((k) => k + 1);
        onLoseHeart();
      }
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < KITABAH_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedWords([]);
      setTypedText('');
      setIsCorrect(null);
    } else {
      onComplete(120);
    }
  };

  return (
    <motion.div
      key={shakeKey}
      animate={shakeKey > 0 ? { x: [0, -12, 12, -10, 10, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-3xl shadow-2xl border-4 border-purple-400 overflow-hidden max-w-4xl mx-auto"
    >
      {/* QUIZIZZ TOP PROGRESS BAR */}
      <div className="bg-indigo-950 px-5 py-3 flex items-center justify-between gap-4">
        <span className="text-xs font-extrabold text-fuchsia-300 whitespace-nowrap">
          Etape Menara {currentIdx + 1}/{KITABAH_QUESTIONS.length}
        </span>
        <div className="flex-1 h-3.5 bg-indigo-900 rounded-full overflow-hidden p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-fuchsia-500 via-purple-400 to-amber-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${playerProgress}%` }}
            transition={{ type: "spring", stiffness: 120 }}
          />
        </div>
        <span className="text-xs font-extrabold text-purple-200">🏰 Burj Al-Kitabah</span>
      </div>

      {/* ANIMATED TOWER ASCENT RACE TRACK WITH RIVAL */}
      <AdventureRaceTrack
        terrain="tower"
        gender={gender}
        playerName={playerName}
        playerProgress={playerProgress}
        rivalProgress={rivalProgress}
        onRivalTick={handleRivalTick}
        isPaused={isCorrect === true}
        isBoosting={isBoosting}
      />

      <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 to-purple-50/40">
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-4 text-center">{q.instruction}</h3>

        {q.type === 'arrange' ? (
          <div className="space-y-6">
            <div
              className="min-h-[90px] bg-purple-100/70 border-2 border-dashed border-purple-400 rounded-2xl p-4 flex flex-wrap items-center justify-start gap-3"
              dir="rtl"
            >
              <AnimatePresence>
                {selectedWords.length === 0 ? (
                  <span className="text-sm text-purple-600 font-semibold font-sans" dir="ltr">
                    Klik potongan batu kata berwarna di bawah secara berurutan (dari kanan ke kiri)...
                  </span>
                ) : (
                  selectedWords.map((w) => (
                    <motion.button
                      key={w}
                      layout
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => toggleWord(w)}
                      className="btn-3d px-5 py-2.5 bg-fuchsia-600 text-white arabic-text text-2xl font-bold rounded-2xl border-b-4 border-fuchsia-800 shadow hover:bg-fuchsia-500 transition-colors"
                    >
                      {w}
                    </motion.button>
                  ))
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap justify-center gap-3.5" dir="rtl">
              {q.scrambledWords.map((w, idx) => {
                const used = selectedWords.includes(w);
                const wordColors = [
                  "bg-sky-500 border-sky-700 text-white",
                  "bg-teal-500 border-teal-700 text-white",
                  "bg-amber-500 border-amber-700 text-white",
                  "bg-purple-600 border-purple-800 text-white"
                ];
                return (
                  <motion.button
                    key={idx}
                    whileHover={!used ? { scale: 1.07, y: -3 } : {}}
                    whileTap={!used ? { scale: 0.92 } : {}}
                    onClick={() => toggleWord(w)}
                    disabled={used || isCorrect === true}
                    className={`btn-3d px-6 py-3 arabic-text text-2xl font-bold rounded-2xl border-b-4 transition-colors ${
                      used
                        ? 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                        : `${wordColors[idx % wordColors.length]} shadow-md`
                    }`}
                  >
                    {w}
                  </motion.button>
                );
              })}
            </div>

            <div className="flex justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedWords([]);
                  setIsCorrect(null);
                }}
                className="btn-3d flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-slate-700 bg-slate-200 border-b-4 border-slate-300 rounded-xl"
              >
                <RotateCcw className="w-4 h-4" /> Ulangi Susunan
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={checkAnswer}
                disabled={selectedWords.length !== q.scrambledWords.length || isCorrect === true}
                className="btn-3d px-7 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-extrabold rounded-xl border-b-4 border-purple-800 shadow transition"
              >
                Periksa Prasasti
              </motion.button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div
              className="bg-purple-100/70 border-2 border-purple-300 rounded-2xl p-6 text-center flex flex-wrap items-center justify-center gap-3"
              dir="rtl"
            >
              <span className="arabic-text text-2xl sm:text-3xl font-bold text-slate-800">{q.prefix}</span>
              <input
                type="text"
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                placeholder="اكتب هنا..."
                dir="rtl"
                className="w-48 px-3 py-2 text-center arabic-text text-2xl font-bold bg-white border-3 border-fuchsia-500 rounded-2xl focus:outline-none focus:ring-4 focus:ring-fuchsia-300 shadow-inner"
              />
              <span className="arabic-text text-2xl sm:text-3xl font-bold text-slate-800">{q.suffix}</span>
            </div>

            <ArabicKeyboard
              onKeyPress={(ch) => setTypedText((prev) => prev + ch)}
              onBackspace={() => setTypedText((prev) => prev.slice(0, -1))}
              onSpace={() => setTypedText((prev) => prev + ' ')}
            />

            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={checkAnswer}
                disabled={!typedText.trim() || isCorrect === true}
                className="btn-3d px-8 py-3 bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-50 text-white font-extrabold rounded-2xl border-b-4 border-fuchsia-800 shadow transition"
              >
                Periksa Tulisan
              </motion.button>
            </div>
          </div>
        )}

        <AnimatePresence>
          {isCorrect === false && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-3 bg-rose-100 border-2 border-rose-400 text-rose-900 rounded-xl text-center text-sm font-bold"
            >
              Susunan atau tulisan belum tepat. Perhatikan kaidah <em>Jumlah Mufidah</em> lalu coba lagi!
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isCorrect === true && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 p-4 bg-emerald-100 border-2 border-emerald-400 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-extrabold text-emerald-950">Sempurna! Karaktermu melesat menyalip Faris.</p>
                  <p className="text-xs text-emerald-800 font-semibold">Arti: "{q.meaning}"</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="btn-3d flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold rounded-2xl border-b-4 border-emerald-700 shadow transition shrink-0"
              >
                {currentIdx + 1 < KITABAH_QUESTIONS.length ? "Pacu ke Prasasti Berikutnya" : "Klaim Kunci Permata"}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
