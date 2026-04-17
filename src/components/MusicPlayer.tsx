/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, Terminal } from 'lucide-react';
import { SONGS } from '../constants';

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentSong = SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("FATAL: PLAYER_INIT_FAILED", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const skipForward = () => { setCurrentSongIndex((prev) => (prev + 1) % SONGS.length); setIsPlaying(true); };
  const skipBack = () => { setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length); setIsPlaying(true); };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-80 p-4 bg-black border-[1px] border-glitch-cyan shadow-[4px_4px_0_var(--color-glitch-magenta)]">
      <audio ref={audioRef} src={currentSong.url} onTimeUpdate={handleTimeUpdate} onEnded={skipForward} />
      
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 px-2 py-1 bg-glitch-cyan text-black font-pixel text-[8px]">
          <Terminal size={10} />
          <span>SIGNAL_DECODER_v4.0</span>
        </div>

        <div className="relative aspect-square border border-glitch-magenta overflow-hidden group">
          <img src={currentSong.cover} alt="DATA_STREAM" className={`w-full h-full object-cover grayscale contrast-150 brightness-75 ${isPlaying ? 'animate-pulse' : ''}`} referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-glitch-magenta/20 mix-blend-screen" />
          {isPlaying && (
            <div className="absolute top-2 left-2 flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1 h-1 bg-white animate-ping" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="font-pixel text-[10px] text-white glitch-text truncate" data-text={currentSong.title}>{currentSong.title}</h3>
          <p className="font-mono text-[8px] text-glitch-magenta uppercase tracking-widest">{currentSong.artist}_ARCHIVE</p>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center font-mono text-[8px] text-glitch-cyan">
            <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : '00:00'}</span>
            <span>STREAMING_DATA</span>
            <span>{audioRef.current ? formatTime(audioRef.current.duration) : '00:00'}</span>
          </div>
          <div className="h-2 bg-glitch-dark border border-glitch-cyan p-[1px]">
            <div className="h-full bg-glitch-magenta" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-glitch-cyan/30 pt-4">
          <button onClick={skipBack} className="p-2 border border-glitch-cyan text-glitch-cyan hover:bg-glitch-cyan hover:text-black">
            <SkipBack size={16} />
          </button>
          
          <button onClick={togglePlay} className="p-4 bg-glitch-magenta text-black hover:bg-white transiton-colors">
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          
          <button onClick={skipForward} className="p-2 border border-glitch-cyan text-glitch-cyan hover:bg-glitch-cyan hover:text-black">
            <SkipForward size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function formatTime(time: number) {
  if (isNaN(time)) return '00:00';
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
