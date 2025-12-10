import React from 'react';
import { RefreshCcw, Home, XCircle, Trophy } from 'lucide-react';
import { Button } from './Button';
import { STUDENT_INFO } from '../constants';

interface GameOverScreenProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onHome: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, highScore, onRestart, onHome }) => {
  const isNewRecord = score > 0 && score >= highScore;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-slate-900 z-50 relative">
      <div className="mb-6 animate-pulse">
        <XCircle size={80} className="text-red-500" />
      </div>

      <h2 className="text-6xl font-black text-white mb-2 tracking-tight">
        انتهت اللعبة!
      </h2>
      <p className="text-slate-400 text-xl mb-10">
        لم تكن سريعاً بما يكفي...
      </p>

      <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl mb-10 w-full max-w-sm relative overflow-hidden">
        {isNewRecord && (
          <div className="absolute top-0 left-0 w-full bg-yellow-500 text-black font-bold py-1 text-sm animate-pulse">
            رقم قياسي جديد!
          </div>
        )}
        
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-1">النتيجة الحالية</p>
            <p className="text-7xl font-black text-white">{score}</p>
          </div>
          
          <div className="w-full h-px bg-slate-700 my-2"></div>
          
          <div className="flex justify-center items-center gap-2 text-yellow-400">
            <Trophy size={20} />
            <p className="text-lg font-bold">الأفضل: {highScore}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 w-full max-w-md px-4 mb-12">
        <Button onClick={onRestart} className="flex-1 w-full justify-center">
          <RefreshCcw size={20} />
          حاول مجدداً
        </Button>
        <Button onClick={onHome} variant="outline" className="flex-1 w-full justify-center">
          <Home size={20} />
          الرئيسية
        </Button>
      </div>

      <div className="p-6 bg-slate-800/40 rounded-xl border border-slate-700/50 w-full max-w-sm backdrop-blur-sm">
         <p className="text-slate-400 text-sm mb-2">إعداد الطالب</p>
         <div className="flex flex-row items-center justify-center gap-3 whitespace-nowrap">
            <span className="text-2xl text-cyan-400 font-bold">{STUDENT_INFO.name}</span>
            <span className="text-xl text-purple-400 font-bold bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700">{STUDENT_INFO.class}</span>
         </div>
      </div>
    </div>
  );
};