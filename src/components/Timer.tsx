/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

export default function Timer() {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60); // 15 minutes in seconds

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const formatNumber = (num: number) => num.toString().padStart(2, '0');
    return {
      minutes: formatNumber(minutes),
      seconds: formatNumber(secs)
    };
  };

  const { minutes, seconds } = formatTime(secondsLeft);
  const isEmergency = secondsLeft < 3 * 60; // Less than 3 minutes

  // Reset function to mimic real-life interaction if needed
  const handleReset = () => {
    setSecondsLeft(15 * 60);
  };

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md shadow-2xl">
      <div className="flex items-center gap-2 mb-3">
        <Clock className={`h-4 w-4 animate-spin ${isEmergency ? 'text-red-400' : 'text-cyan-400'}`} style={{ animationDuration: '6s' }} />
        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Oferta de Lançamento Expira em:
        </span>
      </div>

      {/* Clock display */}
      <div className="flex gap-2 font-mono text-4xl sm:text-5xl font-black tracking-widest text-white">
        <div className="relative rounded-xl border border-white/5 bg-slate-950 px-4 py-3 shadow-inner">
          <span className="relative z-10 text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
            {minutes}
          </span>
          <div className="absolute inset-x-0 top-1/2 h-px bg-slate-900" />
        </div>
        <div className="flex items-center text-cyan-500/80 animate-pulse">:</div>
        <div className="relative rounded-xl border border-white/5 bg-slate-950 px-4 py-3 shadow-inner">
          <span className="relative z-10 text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
            {seconds}
          </span>
          <div className="absolute inset-x-0 top-1/2 h-px bg-slate-900" />
        </div>
      </div>

      {/* Warning Alert */}
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-cyan-950/40 px-3.5 py-1.5 border border-cyan-500/10">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
        </span>
        <p className="text-xs leading-none text-cyan-300 font-medium">
          Doutor Disponível para Avaliação Digital de urgência
        </p>
      </div>

      {/* Out of time logic reset */}
      {secondsLeft === 0 && (
        <button 
          onClick={handleReset}
          className="mt-3 text-2xs italic text-slate-500 underline hover:text-cyan-400"
          id="btn-timer-reactivate"
        >
          Reativar oferta temporária expirada
        </button>
      )}
    </div>
  );
}
