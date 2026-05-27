/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  MessageSquare, 
  Smile, 
  CheckCircle,
  HelpCircle,
  ShieldCheck,
  Zap,
  Clock,
  ArrowRight
} from 'lucide-react';

import { FAQ_ITEMS } from './data';
import Header from './components/Header';
import Timer from './components/Timer';
import Accordion from './components/Accordion';
import TechSection from './components/TechSection';
import TreatmentsSection from './components/TreatmentsSection';
import PortfolioSection from './components/PortfolioSection';
import TestimonialsSection from './components/TestimonialsSection';
import FooterSection from './components/FooterSection';

export default function App() {
  // Smooth scroll helper for primary actions
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-white relative overflow-x-hidden antialiased">
      
      {/* 3D Immersive Gradient Blur Highlights (Ambient Backlight) */}
      <div className="absolute top-[5%] left-[5%] -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute top-[40%] right-[-5%] -z-10 h-[600px] w-[600px] rounded-full bg-emerald-500/5 blur-[150px]" />
      <div className="absolute bottom-[20%] left-[-10%] -z-10 h-[700px] w-[700px] rounded-full bg-cyan-600/5 blur-[160px]" />

      {/* Header Menu */}
      <Header />

      {/* Hero Section */}
      <section id="hero" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Call to Action Text Area */}
            <div className="lg:col-span-7 flex flex-col items-start">
              
              {/* Premium Indicator Tag */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-6 border border-cyan-400/20"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Exatidão Científica Tridimensional</span>
              </motion.div>

              {/* Display Main Title */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight"
              >
                Recupere a confiança de sorrir com{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-white drop-shadow-[0_2px_15px_rgba(6,182,212,0.15)]">
                  implantes rápidos
                </span>{' '}
                e tecnologia guiada
              </motion.h1>

              {/* Subtitle with highly accurate contrast */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl"
              >
                Tratamento personalizado, recuperação acelerada e sedação consciente para um sorriso perfeito sem dor.
              </motion.p>

              {/* Action Buttons with high touch standards */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <button
                  onClick={() => scrollToSection('oferta')}
                  className="group flex items-center justify-center gap-2.5 rounded-2xl bg-cyan-400 px-8 py-4.5 text-base font-bold text-slate-950 shadow-lg shadow-cyan-400/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-cyan-400/40 active:scale-95 animate-pulse"
                  style={{ animationDuration: '3s' }}
                  id="hero-cta-offer"
                >
                  <span>Ver Condições de Lançamento</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>

                <a
                  href="https://wa.me/5511999999999?text=Gostaria%20de%20agendar%20uma%20consulta"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-slate-950/60 px-8 py-4.5 text-base font-bold text-slate-200 transition-all duration-300 hover:bg-slate-900/60 hover:border-cyan-400/30 active:scale-95"
                  referrerPolicy="no-referrer"
                  id="hero-cta-whatsapp"
                >
                  <MessageSquare className="h-5.5 w-5.5 text-emerald-400" />
                  <span>Conversar Agora</span>
                </a>
              </motion.div>

              {/* Proof Badges Row */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/5 pt-8 w-full"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-cyan-400 shrink-0" />
                  <span className="text-sm font-semibold text-slate-300">Avaliação em 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-cyan-400 shrink-0" />
                  <span className="text-sm font-semibold text-slate-300">Sedação VIP Sem Dor</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-cyan-400 shrink-0" />
                  <span className="text-sm font-semibold text-slate-300">Responsabilidade Técnica CRO</span>
                </div>
              </motion.div>
            </div>

            {/* Visual Media Showcase Frame (Aesthetic dentist design) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-cyan-400/5 to-transparent rounded-3xl blur-2xl" />
              
              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-box backdrop-blur-md">
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=720"
                  alt="Sorriso perfeito com dentes alinhados"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl object-cover aspect-4/3 w-full border border-white/5 shadow-inner"
                />

                {/* Micro floating dashboard item on image frame */}
                <div className="absolute bottom-10 left-10 right-10 rounded-2xl border border-white/10 bg-slate-950/85 p-4 backdrop-blur-md shadow-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10">
                      <Zap className="h-5.5 w-5.5 text-cyan-400 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Metodologia Exclusiva</h4>
                      <p className="text-2xs text-slate-400">Recuperação acelerada em poucos dias</p>
                    </div>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                    CRO Certificada
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Section */}
      <TechSection />

      {/* Treatments Section */}
      <TreatmentsSection />

      {/* Section: Action Offer & Timer */}
      <section id="oferta" className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-gradient-to-b from-slate-950 via-slate-900/20 to-slate-950">
        <div className="absolute top-[20%] left-[-10%] -z-10 h-96 w-96 rounded-full bg-cyan-500/5 blur-[140px]" />
        
        <div className="mx-auto max-w-5xl">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-tr from-slate-900 to-slate-950 p-8 sm:p-12 shadow-2xl overflow-hidden">
            
            {/* Glossy lighting details inside board */}
            <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              
              {/* Offer wording column */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-1 px-3.5 py-1 text-[11px] font-bold tracking-wider text-cyan-400 bg-cyan-500/10 rounded-full uppercase border border-cyan-400/20 mb-5">
                  🔥 OPORTUNIDADE TEMPORÁRIA
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
                  Consulte Condições Especiais de Lançamento
                </h2>

                {/* Obligatory urgency copy sentence matching perfectly the instruction */}
                <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed mb-6">
                  Garantia de atendimento e entrega em até Avaliação Completa em até 24 horas.
                </p>

                <p className="text-sm text-slate-400 leading-relaxed mb-8">
                  Dê o passo definitivo hoje mesmo para devolver a forma, a beleza e a estabilidade funcional da sua arcada dentária sem sofrimento físico ou burocracias.
                </p>

                {/* Main Action Direct Link */}
                <a
                  href="https://wa.me/5511999999999?text=Gostaria%20de%20agendar%20uma%20consulta"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-8 py-5 text-base font-black text-slate-950 shadow-xl shadow-cyan-400/20 hover:scale-[1.03] transition-all duration-300"
                  referrerPolicy="no-referrer"
                  id="offer-cta-whatsapp"
                >
                  <MessageSquare className="h-6 w-6 animate-pulse" />
                  <span>Garantir Condições no WhatsApp</span>
                </a>
              </div>

              {/* Timer/Countdown Column */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <Timer />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Accordion Section with exact 10 Questions */}
      <section id="faq" className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              💬 Dúvidas Cirúrgicas & Estéticas
            </div>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
              Perguntas Frequentes (FAQ)
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-400">
              Esclareça todas as dúvidas administrativas, médicas e financeiras sobre os implantes guiados e lentes de porcelana.
            </p>
          </div>

          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Trust Signatures and Security Seals before Footer */}
      <section className="py-12 bg-slate-900/30 border-t border-b border-white/5 px-4">
        <div className="mx-auto max-w-6xl flex flex-wrap justify-center items-center gap-8 md:gap-16 text-slate-400 text-sm font-semibold">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5.5 w-5.5 text-cyan-400" />
            <span>CRO-SP Registrado de Conformidade</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5.5 w-5.5 text-cyan-400" />
            <span>Normas Técnicas da Vigilância Sanitária</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5.5 w-5.5 text-cyan-400" />
            <span>Consultório Hospitalar Autossuficiente</span>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <FooterSection />

      {/* Persistent Floating WhatsApp CTA in the lower right for immediate capture trigger */}
      <a
        href="https://wa.me/5511999999999?text=Gostaria%20de%20agendar%20uma%20consulta"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-emerald-400/40 cursor-pointer animate-bounce hover:bg-emerald-400"
        aria-label="Fale conosco no WhatsApp"
        referrerPolicy="no-referrer"
        id="floating-whatsapp-trigger"
        style={{ animationDuration: '3s' }}
      >
        <MessageSquare className="h-7 w-7" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-400 text-[10px] items-center justify-center font-bold text-slate-950 font-mono">1</span>
        </span>
      </a>
    </div>
  );
}
