import React from 'react';
import { Play, MousePointer2, AlertTriangle, Trophy } from 'lucide-react';
import { Button } from './Button';
import { STUDENT_INFO } from '../constants';

interface StartScreenProps {
  onStart: () => void;
  highScore: number;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, highScore }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-slate-900 relative z-10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-cyan-500 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="mb-8 animate-bounce">
        <MousePointer2 size={64} className="text-cyan-400 mx-auto" />
      </div>

      <h1 className="text-5xl md:text-7xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-sm">
        اضغط قبل ما يختفي
      </h1>

      <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-lg">
        لعبة السرعة والتركيز! هل يمكنك مجاراة السرعة؟
      </p>

      <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 mb-8 w-full max-w-md shadow-xl">
        <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center justify-center gap-2">
          <AlertTriangle size={20} /> طريقة اللعب
        </h3>
        <ul className="text-right space-y-3 text-slate-200">
          <li className="flex items-center gap-3">
            <span className="bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">1</span>
            تظهر دائرة واحدة عشوائيًا.
          </li>
          <li className="flex items-center gap-3">
            <span className="bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">2</span>
            عندك ثانية واحدة فقط للضغط عليها.
          </li>
          <li className="flex items-center gap-3">
            <span className="bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">3</span>
            إذا ضغطتها تربح نقطة وتظهر التالية.
          </li>
          <li className="flex items-center gap-3 text-red-400 font-bold">
            <span className="bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white">!</span>
            إذا فاتتك، تخسر فوراً.
          </li>
        </ul>
      </div>

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full border border-yellow-500/30">
          <Trophy size={18} />
          <span className="font-bold">أعلى نتيجة: {highScore}</span>
        </div>
      </div>

      <Button onClick={onStart} className="w-64 text-2xl py-4 shadow-cyan-500/20">
        <Play size={28} fill="currentColor" />
        ابدأ اللعب
      </Button>

      <footer className="mt-12 text-slate-500 font-medium border-t border-slate-800 pt-6 w-full max-w-md">
        <p className="text-lg text-slate-400 mb-2">إعداد الطالب</p>
        <div className="flex flex-row items-center justify-center gap-3 whitespace-nowrap">
          <span className="text-2xl text-cyan-400 font-bold">{STUDENT_INFO.name}</span>
          <span className="text-xl text-purple-400 font-bold bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">{STUDENT_INFO.class}</span>
        </div>
      </footer>
    </div>
  );
};