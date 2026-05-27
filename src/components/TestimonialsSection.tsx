/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-950/40 border-t border-white/5">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        {/* Rating Banner Title Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-4">
            💬 Avaliações de Pacientes
          </div>

          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Histórias Reais de Transformação
          </h2>

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-400">
            A opinião de quem confiou na tecnologia de ponta do Sorriso Premium para recuperar a estética e a segurança ao sorrir.
          </p>

          {/* Average Badge - Google Reviews Style */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-white/10 bg-slate-900/60 px-8 py-5 backdrop-blur-md shadow-2xl">
            <div className="flex items-center gap-2">
              <span className="text-4xl font-black text-white">4.9</span>
              <span className="text-lg text-slate-400">/ 5</span>
            </div>

            {/* Vertically self centered star group */}
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400 drop-shadow-[0_0_5px_rgba(253,224,71,0.5)]" />
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-1 font-semibold">
                Nota média com base em +350 avaliações de pacientes
              </p>
            </div>

            <div className="hidden sm:block h-8 w-px bg-white/10" />

            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-400" />
              <span className="text-xs font-bold tracking-wider uppercase text-emerald-400">
                Selo 100% Verificado
              </span>
            </div>
          </div>
        </div>

        {/* 6 Grid Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-md shadow-lg hover:border-cyan-500/20 transition-all duration-300"
              id={`review-card-${review.id}`}
            >
              <div>
                {/* Headers */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      referrerPolicy="no-referrer"
                      className="h-11 w-11 rounded-full object-cover border border-white/10"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-white">
                        {review.name}
                      </h3>
                      <p className="text-2xs text-slate-400">
                        {review.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="h-3 w-3" />
                    <span>Paciente</span>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Text comment */}
                <p className="text-sm font-medium text-slate-300 leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4">
                <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-widest">
                  Avaliação via Google Reviews • Premium Clinique
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
