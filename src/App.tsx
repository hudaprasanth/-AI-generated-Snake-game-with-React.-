/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Database, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 lg:p-8 relative bg-glitch-dark selection:bg-glitch-magenta selection:text-black">
      {/* Glitch Overlays */}
      <div className="noise" />
      <div className="tear-line" />
      
      {/* Header Interruption */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-glitch-cyan opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-glitch-magenta opacity-20 animate-pulse" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        
        {/* Header Section */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-block border-4 border-glitch-cyan bg-black p-4 mb-4 transform -skew-x-12">
            <h1 className="text-4xl lg:text-6xl font-pixel text-white glitch-text leading-none uppercase" data-text="NEURAL_CORRUPT">
              NEURAL_CORRUPT
            </h1>
          </div>
          <div className="flex items-center justify-center gap-6 font-mono text-[10px] text-glitch-magenta uppercase tracking-[0.4em]">
            <span>STK_OVRFLW_DETECTION</span>
            <div className="w-2 h-2 bg-glitch-cyan animate-ping" />
            <span>PKT_LOSS_92%</span>
          </div>
        </motion.header>

        {/* Content Matrix */}
        <div className="grid grid-cols-1 xl:grid-cols-[240px_1fr_320px] gap-12 items-start w-full">
          
          {/* System Terminal (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden xl:flex flex-col gap-4 p-4 border border-glitch-cyan/30 bg-black/80 font-mono text-[9px] uppercase leading-tight"
          >
            <div className="flex items-center gap-2 text-glitch-magenta mb-2">
              <Terminal size={14} />
              <span className="font-pixel text-[8px]">LOG_STREAM</span>
            </div>
            
            <div className="space-y-2 opacity-80">
              <p className="text-white">{">>"} ANALYZING_BUFFER_0x4F2A</p>
              <p className="text-glitch-cyan">{">>"} AUDIO_PHASE_SHIFT: +0.2ms</p>
              <p className="text-glitch-magenta">{">>"} SNAKE_INSTANCE_ID: 88AF</p>
              <div className="h-4 w-full bg-glitch-cyan/10 relative overflow-hidden">
                <motion.div 
                  animate={{ x: [-100, 240] }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="absolute inset-0 bg-glitch-cyan/40 w-12"
                />
              </div>
              <p className="text-zinc-500">{">>"} LATENCY_SPIKE_DETECTED</p>
              <p className="text-white">{">>"} RENDERING_PIXELS...</p>
              <p className="text-glitch-magenta animate-pulse">{">>"} CRITICAL_SYNC_REQUIRED</p>
            </div>

            <div className="mt-6 p-2 border-t border-glitch-cyan/20">
              <div className="flex justify-between mb-1">
                <span>CPU_LOAD</span>
                <span className="text-glitch-cyan font-pixel text-[6px]">98.2%</span>
              </div>
              <div className="h-1 bg-zinc-800">
                <div className="h-full bg-glitch-magenta w-[98%]" />
              </div>
            </div>
          </motion.div>

          {/* Core Interface (Center) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-glitch-magenta" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-glitch-cyan" />
              <SnakeGame />
            </div>
            
            <div className="w-full max-w-sm flex items-center gap-4 px-4 py-2 bg-glitch-magenta text-black font-pixel text-[8px]">
              <Activity size={12} />
              <span className="animate-pulse">DIRECT_FEED_ESTABLISHED</span>
              <span className="ml-auto">BPS: 204.1K</span>
            </div>
          </motion.div>

          {/* Signal Processor (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex justify-center xl:justify-start"
          >
            <MusicPlayer />
          </motion.div>

        </div>

        {/* Footer Glitch */}
        <footer className="mt-16 py-8 border-t border-glitch-cyan/20 w-full flex flex-col items-center gap-2">
          <div className="flex gap-4 font-pixel text-[6px] text-zinc-500 uppercase tracking-widest">
            <span>EST_1988</span>
            <div className="text-glitch-magenta">UNAUTHORIZED_ACCESS_PROHIBITED</div>
            <span>END_OF_LINE</span>
          </div>
          <p className="font-mono text-[8px] text-glitch-cyan/40 mt-2">
            TERMINAL_ID: 104-55-927 // NODE: AIS_CORP_01
          </p>
        </footer>
      </div>
    </div>
  );
}
