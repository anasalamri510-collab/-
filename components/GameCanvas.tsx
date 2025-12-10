import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CircleData, Position } from '../types';
import { INITIAL_DURATION, MIN_DURATION, CIRCLE_SIZE, COLORS, DECREMENT_PER_LEVEL } from '../constants';

interface GameCanvasProps {
  onScoreUpdate: (newScore: number) => void;
  onGameOver: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ onScoreUpdate, onGameOver }) => {
  const [circle, setCircle] = useState<CircleData | null>(null);
  const [score, setScore] = useState(0);
  const [gameArea, setGameArea] = useState<{ width: number; height: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  // Initialize game area size on mount
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setGameArea({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Calculate position avoiding edges
  const getRandomPosition = useCallback((width: number, height: number): Position => {
    const padding = 20; // Safe zone from edge
    const maxX = width - CIRCLE_SIZE - padding;
    const maxY = height - CIRCLE_SIZE - padding;
    
    return {
      left: Math.max(padding, Math.random() * maxX),
      top: Math.max(padding, Math.random() * maxY),
    };
  }, []);

  // Spawn a new circle based on current score
  const spawnCircle = useCallback((currentScore: number) => {
    if (!gameArea) return;

    // Clear existing timer if any
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Calculate difficulty (duration) based on score
    // Every point reduces duration, down to MIN_DURATION
    const reduction = currentScore * DECREMENT_PER_LEVEL;
    const newDuration = Math.max(MIN_DURATION, INITIAL_DURATION - reduction);
    
    const position = getRandomPosition(gameArea.width, gameArea.height);
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    const newCircle: CircleData = {
      id: Date.now(),
      position,
      color,
      duration: newDuration
    };

    setCircle(newCircle);

    // Set the "Game Over" timer
    timerRef.current = window.setTimeout(() => {
      onGameOver();
    }, newDuration);

  }, [gameArea, onGameOver, getRandomPosition]);

  // Start game when area is ready
  useEffect(() => {
    if (gameArea && !circle) {
      spawnCircle(0);
    }
    // Cleanup on unmount
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameArea]);

  const handleCircleClick = (e: React.MouseEvent) => {
    // Stop the click from bubbling up to the container (which causes game over)
    e.stopPropagation();

    // Increment score
    const newScore = score + 1;
    setScore(newScore);
    onScoreUpdate(newScore);
    
    // Immediately spawn next circle with updated difficulty
    spawnCircle(newScore);
  };

  const handleBackgroundClick = () => {
    // If user clicks anywhere else, Game Over!
    onGameOver();
  };

  if (!gameArea || !circle) return <div className="w-full h-full bg-slate-900" ref={containerRef} />;

  return (
    <div 
      ref={containerRef} 
      onClick={handleBackgroundClick}
      className="relative w-full h-full overflow-hidden bg-slate-900 cursor-crosshair touch-none"
    >
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Score HUD */}
      <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none z-10">
        <div className="text-6xl font-black text-slate-800 drop-shadow-[0_2px_2px_rgba(255,255,255,0.1)] select-none">
          {score}
        </div>
      </div>

      {/* The Target Circle */}
      <div
        onClick={handleCircleClick}
        // Use inline styles for dynamic position
        style={{
          top: circle.position.top,
          left: circle.position.left,
          width: CIRCLE_SIZE,
          height: CIRCLE_SIZE
        }}
        className={`
          absolute rounded-full shadow-2xl cursor-pointer
          transform transition-transform active:scale-90
          flex items-center justify-center
          ${circle.color}
          shadow-[0_0_30px_rgba(255,255,255,0.4)]
          border-4 border-white/20
        `}
      >
        <div className="w-1/3 h-1/3 bg-white/30 rounded-full blur-[2px]" />
      </div>
    </div>
  );
};