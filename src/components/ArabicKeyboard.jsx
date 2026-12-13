import React from 'react';
import { motion } from 'framer-motion';
import { Delete, Space } from 'lucide-react';

const ARABIC_ROWS = [
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
  ['ئ', 'ء', 'ؤ', 'ر', 'لا', 'ى', 'ة', 'و', 'ز', 'ظ', 'ذ'],
  ['َ', 'ُ', 'ِ', 'ّ', 'ْ', 'ً', 'ٌ', 'ٍ', 'أ', 'إ', 'آ']
];

export default function ArabicKeyboard({ onKeyPress, onBackspace, onSpace }) {
  return (
    <div className="bg-indigo-950 p-3.5 rounded-2xl shadow-xl border-2 border-indigo-700 select-none" dir="rtl">
      <div className="text-xs text-amber-300 font-bold mb-2 text-center font-sans" dir="ltr">
        ⌨️ Keyboard Virtual Arab (Klik huruf atau harakat)
      </div>
      <div className="flex flex-col gap-1.5">
        {ARABIC_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1 flex-wrap">
            {row.map((char, cIdx) => (
              <motion.button
                key={cIdx}
                type="button"
                whileHover={{ scale: 1.14, y: -2 }}
                whileTap={{ scale: 0.88 }}
                onClick={() => onKeyPress(char)}
                className="w-9 h-10 sm:w-11 sm:h-11 bg-indigo-800 hover:bg-amber-500 text-white font-arabic text-xl rounded-xl border-b-4 border-indigo-950 hover:border-amber-700 shadow transition-colors flex items-center justify-center"
              >
                {char}
              </motion.button>
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-2 mt-1.5" dir="ltr">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSpace}
            className="px-8 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-sm font-bold border-b-4 border-teal-800 flex items-center gap-1.5 transition-colors"
          >
            <Space className="w-4 h-4" /> Spasi
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBackspace}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-sm font-bold border-b-4 border-rose-800 flex items-center gap-1.5 transition-colors"
          >
            <Delete className="w-4 h-4" /> Hapus
          </motion.button>
        </div>
      </div>
    </div>
  );
}
