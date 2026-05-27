/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ScanFace, Cpu, Sparkles } from 'lucide-react';
import { TECH_BENEFITS } from '../data';

// Helper to map string to Lucide icon beautifully
const getIcon = (name: string) => {
  switch (name) {
    case 'ScanFace':
      return <ScanFace className="h-7 w-7 text-cyan-400" />;
    case 'Cpu':
      return <Cpu className="h-7 w-7 text-cyan-400" />;
    case 'Sparkle':
    default:
      return <Sparkles className="h-7 w-7 text-cyan-400" />;
  }
};

export default function TechSection() {
  return (
    <section id="tecnologia" className="relative py-20 px-4 sm:px-6 lg:px-8">
      {/* Visual lighting background blob */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            🧬 Alta Confiabilidade Médica
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Tecnologia Odontológica de Ponta
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-400">
            Utilizamos equipamentos de última geração para garantir procedimentos confortáveis, extremamente rápidos e precisos.
          </p>
        </div>

        {/* 3 Columns Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TECH_BENEFITS.map((tech) => (
            <div
              key={tech.id}
              className="group relative rounded-2xl border border-white/10 bg-slate-900/45 p-8 transition-all duration-300 backdrop-blur-md glow-cyan-hover hover:-translate-y-1 hover:border-cyan-500/30"
              id={`tech-card-${tech.id}`}
            >
              {/* Spherical glowing radial background */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-950/80 to-slate-950 border border-cyan-500/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
                {getIcon(tech.iconName)}
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                {tech.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                {tech.description}
              </p>

              {/* Bullet style helper tag */}
              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-cyan-400">
                <span>Tecnologia Guiada Premium</span>
                <span className="h-1 w-1 rounded-full bg-cyan-400" />
                <span>100% Digital</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
