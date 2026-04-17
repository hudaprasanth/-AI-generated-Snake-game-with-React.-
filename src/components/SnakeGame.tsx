/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause, AlertTriangle } from 'lucide-react';
import { Point } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(prev => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isGameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => { if (gameLoopRef.current) clearInterval(gameLoopRef.current); };
  }, [moveSnake, isGameOver, isPaused, speed]);

  return (
    <div className="relative flex flex-col items-center gap-6 p-1 bg-black border-[4px] border-glitch-cyan shadow-[8px_8px_0_var(--color-glitch-magenta)]">
      <div className="flex justify-between w-full px-2 py-1 bg-glitch-magenta text-black font-pixel text-[8px]">
        <div className="flex flex-col">
          <span>DATA_FRAGS: {score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span>MAX_LOG: {highScore}</span>
        </div>
      </div>

      <div 
        className="relative bg-[#050505] border-2 border-glitch-cyan overflow-hidden"
        style={{ 
          width: '320px', 
          height: '320px',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

        {snake.map((segment, i) => (
          <div
            key={i}
            className={`w-full h-full ${i === 0 ? 'bg-glitch-cyan' : 'bg-glitch-magenta'} border-[1px] border-black`}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        <motion.div
          animate={{ opacity: [1, 0, 1], x: [0, 2, -2, 0] }}
          transition={{ repeat: Infinity, duration: 0.1 }}
          className="w-full h-full bg-white border border-glitch-cyan"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/90 backdrop-blur-none"
            >
              {isGameOver ? (
                <div className="text-center p-4 border-2 border-glitch-magenta">
                  <h2 className="text-2xl font-pixel text-glitch-magenta glitch-text mb-4" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                  <p className="font-mono text-[10px] text-glitch-cyan mb-6">RECURSION_DEPTH_EXCEEDED</p>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-2 bg-glitch-magenta text-black font-pixel text-[10px] hover:bg-white transition-colors uppercase"
                  >
                    INITIATE_RECOVERY
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="p-6 border-4 border-glitch-cyan text-glitch-cyan hover:bg-glitch-cyan hover:text-black transition-all"
                  >
                    <Play size={48} />
                  </button>
                  <p className="mt-4 font-pixel text-[10px] text-glitch-cyan glitch-text" data-text="IDLE_PROCESS">IDLE_PROCESS</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-2 w-full">
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="flex-1 py-2 border-2 border-glitch-cyan text-glitch-cyan font-pixel text-[8px] hover:bg-glitch-cyan hover:text-black transition-colors"
        >
          {isPaused ? 'BOOT' : 'HALT'}
        </button>
        <button 
          onClick={resetGame}
          className="flex-1 py-2 border-2 border-glitch-magenta text-glitch-magenta font-pixel text-[8px] hover:bg-glitch-magenta hover:text-black transition-colors"
        >
          FLUSH
        </button>
      </div>
    </div>
  );
}
