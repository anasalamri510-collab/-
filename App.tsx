import React, { useState, useEffect } from 'react';
import { GameState } from './types';
import { StartScreen } from './components/StartScreen';
import { GameCanvas } from './components/GameCanvas';
import { GameOverScreen } from './components/GameOverScreen';
import { CountdownScreen } from './components/CountdownScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Load high score from local storage
  useEffect(() => {
    const saved = localStorage.getItem('circleClickerHighScore');
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  const startSequence = () => {
    setScore(0);
    setGameState(GameState.COUNTDOWN);
  };

  const startGame = () => {
    setGameState(GameState.PLAYING);
  };

  const handleGameOver = () => {
    setGameState(GameState.GAME_OVER);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('circleClickerHighScore', score.toString());
    }
  };

  const goHome = () => {
    setGameState(GameState.IDLE);
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-slate-900 text-white font-cairo">
      {gameState === GameState.IDLE && (
        <StartScreen onStart={startSequence} highScore={highScore} />
      )}

      {gameState === GameState.COUNTDOWN && (
        <CountdownScreen onComplete={startGame} />
      )}

      {gameState === GameState.PLAYING && (
        <GameCanvas 
          onScoreUpdate={setScore} 
          onGameOver={handleGameOver} 
        />
      )}

      {gameState === GameState.GAME_OVER && (
        <GameOverScreen 
          score={score} 
          highScore={highScore} 
          onRestart={startSequence}
          onHome={goHome}
        />
      )}
    </div>
  );
};

export default App;