/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PORTFOLIO_ITEMS } from '../data';
import { ExternalLink, Search } from 'lucide-react';

export default function PortfolioSection() {
  const handleConsult = () => {
    const element = document.getElementById('oferta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="portfolio" className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      {/* Background spot */}
      <div className="absolute bottom-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-600/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            🦷 Tecnologia & Resultados
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Casos de Sucesso e Infraestrutura
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-400">
            Veja em detalhes nossa estrutura clínica avançada e a excelência que aplicamos em cada transformação estética de sorriso.
          </p>
        </div>

        {/* 6 Images Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={handleConsult}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 aspect-3/2 cursor-pointer shadow-xl transition-all duration-300"
              id={`portfolio-item-${item.id}`}
            >
              {/* Actual Image with referrerPolicy */}
              <img
                src={item.imgUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
              />

              {/* Glowing Gradient Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-85 group-hover:from-slate-950/95 group-hover:via-slate-950/80 transition-all duration-300" />

              {/* Grid content and action button */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full">
                <span className="inline-block tracking-wider text-2xs uppercase font-extrabold text-cyan-400">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white tracking-tight mt-1.5 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 max-h-0 overflow-hidden group-hover:max-h-16 group-hover:mt-2 transition-all duration-550 ease-in-out">
                  {item.caption}
                </p>

                {/* Floating Action Badge */}
                <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/80 border border-white/10 text-white opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                  <Search className="h-4 w-4 text-cyan-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-400">
            *Todas as imagens representam equipamentos e ambientes reais voltados à Odontologia Estética Avançada.
          </p>
        </div>
      </div>
    </section>
  );
}
