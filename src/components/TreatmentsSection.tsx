/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Activity, Sparkles, Smile, ArrowRight } from 'lucide-react';
import { TREATMENTS } from '../data';

const getTreatmentIcon = (name: string) => {
  switch (name) {
    case 'Activity':
      return <Activity className="h-7 w-7 text-cyan-400" />;
    case 'Sparkles':
      return <Sparkles className="h-7 w-7 text-cyan-400" />;
    case 'Smile':
    default:
      return <Smile className="h-7 w-7 text-cyan-400" />;
  }
};

export default function TreatmentsSection() {
  const scrollToOffer = () => {
    const element = document.getElementById('oferta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="tratamentos" className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-slate-950/20">
      {/* Backlight flare glow */}
      <div className="absolute top-[30%] right-[-10%] -z-10 h-80 w-80 rounded-full bg-cyan-600/5 blur-[130px]" />

      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            ⭐️ Tratamentos Sob Medida
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Nossos Tratamentos Mais Procurados
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-400">
            Especialidades planejadas sob medida para restabelecer a estética e a plena funcionalidade do seu sorriso.
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TREATMENTS.map((treatment) => (
            <div
              key={treatment.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-8 shadow-2xl transition-all duration-300 backdrop-blur-md hover:-translate-y-1 hover:border-cyan-500/45 hover:shadow-cyan-500/5"
              id={`treatment-card-${treatment.id}`}
            >
              <div>
                {/* Icon wrapper with glow element */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-950/60 border border-cyan-500/20 shadow-md shadow-cyan-500/5 group-hover:bg-cyan-900/40 transition-colors">
                  {getTreatmentIcon(treatment.iconName)}
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  {treatment.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                  {treatment.description}
                </p>
              </div>

              <div className="mt-8 border-t border-white/5 pt-4">
                <button
                  onClick={scrollToOffer}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 transition-colors group-hover:text-cyan-300"
                  id={`treatment-btn-${treatment.id}`}
                >
                  Consultar Condições
                  <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
