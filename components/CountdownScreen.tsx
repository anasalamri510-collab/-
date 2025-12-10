import React, { useState, useEffect } from 'react';

interface CountdownScreenProps {
  onComplete: () => void;
}

export const CountdownScreen: React.FC<CountdownScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Show "Go!" briefly then start
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [count, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white z-50 fixed inset-0">
      <div 
        key={count} 
        className="text-9xl font-black text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] animate-[ping_0.8s_cubic-bezier(0,0,0.2,1)_1]"
      >
        {count > 0 ? count : 'انطلق!'}
      </div>
    </div>
  );
};