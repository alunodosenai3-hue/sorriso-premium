/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Smile, MessageSquare, Menu, X, Sparkles } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollSection('hero')}>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/20">
              <Smile className="h-6 w-6 text-slate-950" />
            </div>
            <div>
              <span className="bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
                SORRISO
              </span>
              <span className="block text-xs font-medium tracking-widest text-cyan-400">
                PREMIUM
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <button
              onClick={() => scrollSection('tecnologia')}
              className="transition-colors hover:text-cyan-400"
            >
              Tecnologia
            </button>
            <button
              onClick={() => scrollSection('tratamentos')}
              className="transition-colors hover:text-cyan-400"
            >
              Tratamentos
            </button>
            <button
              onClick={() => scrollSection('portfolio')}
              className="transition-colors hover:text-cyan-400"
            >
              Casos Reais
            </button>
            <button
              onClick={() => scrollSection('depoimentos')}
              className="transition-colors hover:text-cyan-400"
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollSection('faq')}
              className="transition-colors hover:text-cyan-400"
            >
              Dúvidas
            </button>
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center">
            <a
              href="https://wa.me/5511999999999?text=Gostaria%20de%20agendar%20uma%20consulta"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/10 transition-all duration-300 hover:scale-[1.03] hover:shadow-cyan-400/30"
              referrerPolicy="no-referrer"
              id="cta-header-desktop"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-100 outline-none hover:bg-slate-800 focus:ring-2 focus:ring-cyan-500"
              aria-label="Alternar Menu"
              id="hamburger-menu-btn"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {isOpen && (
        <div className="border-t border-white/5 bg-slate-950/95 px-4 py-4 md:hidden backdrop-blur-lg">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => scrollSection('tecnologia')}
              className="flex items-center gap-2 py-2 text-left text-base font-semibold text-slate-200 hover:text-cyan-400"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              Tecnologia 3D
            </button>
            <button
              onClick={() => scrollSection('tratamentos')}
              className="flex items-center gap-2 py-2 text-left text-base font-semibold text-slate-200 hover:text-cyan-400"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              Tratamentos Premium
            </button>
            <button
              onClick={() => scrollSection('portfolio')}
              className="flex items-center gap-2 py-2 text-left text-base font-semibold text-slate-200 hover:text-cyan-400"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              Casos Clínicos
            </button>
            <button
              onClick={() => scrollSection('depoimentos')}
              className="flex items-center gap-2 py-2 text-left text-base font-semibold text-slate-200 hover:text-cyan-400"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              Depoimentos de Sucesso
            </button>
            <button
              onClick={() => scrollSection('faq')}
              className="flex items-center gap-2 py-2 text-left text-base font-semibold text-slate-200 hover:text-cyan-400"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              Perguntas Frequentes
            </button>
            <a
              href="https://wa.me/5511999999999?text=Gostaria%20de%20agendar%20uma%20consulta"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3.5 text-center text-base font-bold text-slate-950 shadow-lg shadow-cyan-500/20 active:scale-95"
              referrerPolicy="no-referrer"
              id="cta-header-mobile"
            >
              <MessageSquare className="h-5 w-5" />
              Agendar Avaliação Rápida
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
