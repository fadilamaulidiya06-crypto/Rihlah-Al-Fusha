import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Mic, Volume2, ArrowRight, Sparkles } from 'lucide-react';
import { KALAM_QUESTIONS } from '../data/gameData';
import AdventureRaceTrack from './AdventureRaceTrack';

export default function KalamStage({ gender, playerName, onComplete, addVocab }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isPassed, setIsPassed] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [rivalProgress, setRivalProgress] = useState(8);
  const [isBoosting, setIsBoosting] = useState(false);

  const q = KALAM_QUESTIONS[currentIdx];
  const playerProgress = ((currentIdx + (isPassed ? 1 : 0)) / KALAM_QUESTIONS.length) * 100;

  const handleRivalTick = useCallback(() => {
    setRivalProgress((prev) => (prev >= 94 ? 94 : prev + 1.2));
  }, []);

  const speakNpc = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(q.npcPromptArabic);
      u.lang = 'ar-SA';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const normalizeArabic = (str) => {
    return str
      .replace(/[\u064B-\u065F]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A\s]/g, '')
      .trim();
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setFeedback("Browser tidak mendukung pengenalan suara. Gunakan tombol 'Simulasi Pelafalan Berhasil' di bawah.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setFeedback("Silakan ucapkan jawaban bahasa Arab sekarang...");
    };

    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      setTranscript(spoken);
      const normSpoken = normalizeArabic(spoken);
      const normTarget = normalizeArabic(q.targetPlain);

      const targetWords = normTarget.split(' ');
      const matched = targetWords.filter((w) => normSpoken.includes(w));

      if (matched.length >= Math.max(1, Math.floor(targetWords.length * 0.4))) {
        setIsPassed(true);
        setIsBoosting(true);
        setTimeout(() => setIsBoosting(false), 1200);
        setFeedback("MasyaAllah! Pelafalan Anda dipahami oleh Tajir Tariq.");
        addVocab(q.vocab);
      } else {
        setFeedback(`Terdengar: "${spoken}". Coba ucapkan lagi dengan lebih jelas atau gunakan tombol simulasi.`);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      setFeedback("Mikrofon tidak terdeteksi / izin ditolak. Anda bisa memakai tombol Simulasi Latihan.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSimulatePass = () => {
    setTranscript(q.targetArabic);
    setIsPassed(true);
    setIsBoosting(true);
    setTimeout(() => setIsBoosting(false), 1200);
    setFeedback("Latihan pelafalan dikonfirmasi! Karaktermu berlari melesat maju.");
    addVocab(q.vocab);
  };

  const handleNext = () => {
    if (currentIdx + 1 < KALAM_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setTranscript('');
      setIsPassed(false);
      setFeedback('');
    } else {
      onComplete(110);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 overflow-hidden max-w-4xl mx-auto"
    >
      {/* QUIZIZZ TOP PROGRESS BAR */}
      <div className="bg-indigo-950 px-5 py-3 flex items-center justify-between gap-4">
        <span className="text-xs font-extrabold text-emerald-300 whitespace-nowrap">
          Etape Pasar {currentIdx + 1}/{KALAM_QUESTIONS.length}
        </span>
        <div className="flex-1 h-3.5 bg-indigo-900 rounded-full overflow-hidden p-0.5">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${playerProgress}%` }}
            transition={{ type: "spring", stiffness: 120 }}
          />
        </div>
        <span className="text-xs font-extrabold text-amber-300">🕌 Suq Al-Kalam</span>
      </div>

      {/* ANIMATED BAZAAR SPRINT TRACK WITH RIVAL */}
      <AdventureRaceTrack
        terrain="bazaar"
        gender={gender}
        playerName={playerName}
        playerProgress={playerProgress}
        rivalProgress={rivalProgress}
        onRivalTick={handleRivalTick}
        isPaused={isPassed}
        isBoosting={isBoosting}
      />

      <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 to-emerald-50/40">
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 mb-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-emerald-800 uppercase">Tajir Tariq berkata:</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={speakNpc}
              className="btn-3d flex items-center gap-1.5 text-xs bg-emerald-500 text-white px-3.5 py-2 rounded-xl font-extrabold border-b-4 border-emerald-700 hover:bg-emerald-400 transition shadow"
            >
              <Volume2 className="w-4 h-4" /> Putar Ucapan Pedagang
            </motion.button>
          </div>
          <p className="arabic-text text-2xl sm:text-3xl font-bold text-slate-900 my-1">
            {q.npcPromptArabic}
          </p>
          <p className="text-sm text-slate-600 italic">"{q.npcPromptMeaning}"</p>
        </div>

        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 mb-6 shadow-sm">
          <p className="text-xs font-extrabold text-amber-800 uppercase mb-1">Balas dengan Mengucapkan:</p>
          <p className="arabic-text text-2xl sm:text-3xl font-bold text-amber-950 mb-1">
            {q.targetArabic}
          </p>
          <p className="text-sm font-bold text-amber-800">{q.targetTransliteration}</p>
          <p className="text-xs text-slate-600 mt-1">Artinya: "{q.meaning}"</p>
        </div>

        <div className="flex flex-col items-center gap-3 my-4 relative">
          <div className="relative">
            {isListening && (
              <motion.span
                animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute inset-0 rounded-2xl bg-rose-500"
              />
            )}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={startListening}
              disabled={isListening || isPassed}
              className={`btn-3d relative z-10 flex items-center gap-3 px-8 py-4 rounded-2xl font-extrabold text-white border-b-4 shadow-lg transition ${
                isListening
                  ? 'bg-rose-600 border-rose-800'
                  : 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700'
              }`}
            >
              <Mic className="w-6 h-6" />
              {isListening ? "Mendengarkan Suara Anda..." : isPassed ? "Pelafalan Berhasil!" : "Tekan & Ucapkan Jawaban"}
            </motion.button>
          </div>

          {!isPassed && (
            <button
              onClick={handleSimulatePass}
              className="text-xs text-slate-500 hover:text-emerald-700 font-semibold underline flex items-center gap-1 mt-1"
            >
              <Sparkles className="w-3.5 h-3.5" /> Mode Tanpa Mic (Simulasi Pelafalan Berhasil)
            </button>
          )}
        </div>

        {transcript && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-4 bg-white border border-slate-200 rounded-2xl text-center mb-4">
            <p className="text-xs text-slate-500">Hasil Tangkapan Suara:</p>
            <p className="arabic-text text-2xl font-bold text-slate-800">{transcript}</p>
          </motion.div>
        )}

        {feedback && (
          <p className={`text-center text-sm font-bold mb-4 ${isPassed ? 'text-emerald-700' : 'text-amber-700'}`}>
            {feedback}
          </p>
        )}

        {isPassed && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end mt-4">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="btn-3d flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold rounded-2xl border-b-4 border-emerald-800 shadow-lg transition"
            >
              {currentIdx + 1 < KALAM_QUESTIONS.length ? "Berlari ke Dialog Berikutnya" : "Klaim Kunci Permata"}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
