/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Smile, Mail, Phone, MapPin, Instagram, Facebook, Shield } from 'lucide-react';

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    const element = document.getElementById('hero');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
      {/* Glow dot in footer background */}
      <div className="absolute bottom-0 right-1/4 -z-10 h-64 w-64 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Col 1: Bio */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 cursor-pointer mb-5" onClick={handleScrollTop}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600">
                <Smile className="h-5.5 w-5.5 text-slate-950" />
              </div>
              <div>
                <span className="bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
                  SORRISO
                </span>
                <span className="block text-[10px] font-semibold tracking-widest text-cyan-400 uppercase">
                  PREMIUM
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              O Sorriso Premium é um centro avançado de implantologia e estética bucal guiada. Oferecemos conforto e previsibilidade cirúrgica por fluxo totalmente digital com equipamentos excepcionais.
            </p>
          </div>

          {/* Col 2: Social media networks and contacts */}
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-5">
              Contatos Diretos
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href="tel:11988888888"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors"
                  id="footer-call-tel"
                >
                  <Phone className="h-4.5 w-4.5 text-cyan-400" />
                  <span>(11) 98888-8888</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5511999999999?text=Gostaria%20de%20agendar%20uma%20consulta"
                  target="_blank"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors"
                  id="footer-call-whatsapp"
                >
                  <Phone className="h-4.5 w-4.5 text-emerald-400" />
                  <span className="text-slate-300">WhatsApp Comercial</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@sorrisopremium.com.br"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors"
                  id="footer-call-email"
                >
                  <Mail className="h-4.5 w-4.5 text-cyan-400" />
                  <span>contato@sorrisopremium.com.br</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="h-4.5 w-4.5 text-cyan-400 mt-1 shrink-0" />
                <span>Rua Avançada da Odontologia, 1200 - Jardins, São Paulo - SP</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Social & digital presence */}
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-5">
              Presença Digital
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href="https://instagram.com/sorrisopremium.oficial"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors"
                  referrerPolicy="no-referrer"
                  id="footer-link-instagram"
                >
                  <Instagram className="h-4.5 w-4.5 text-cyan-400" />
                  <span>@sorrisopremium.oficial</span>
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/sorrisopremiumcl"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors"
                  referrerPolicy="no-referrer"
                  id="footer-link-facebook"
                >
                  <Facebook className="h-4.5 w-4.5 text-cyan-400" />
                  <span>sorrisopremiumcl</span>
                </a>
              </li>
              <li className="text-slate-400">
                <span className="block font-bold text-slate-300 mb-1">
                  Google Meu Negócio:
                </span>
                <span>Sorriso Premium Centro Odontológico</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Medical Compliance & opening schedule */}
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-5">
              Horário e Registro
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span>Segunda a Sexta: 08:00 - 19:00</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span>Sábado: 08:00 - 13:00</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                <span>Domingos: Fechado (Urgência sob aviso)</span>
              </li>
              <li className="text-xs pt-4 border-t border-white/5 text-slate-500">
                Responsável Técnico: Dr. Arthur Camargo • CRO-SP 123456
              </li>
            </ul>
          </div>
        </div>

        {/* Lower administrative rules and compliance row */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Sorriso Premium Centro Odontológico Ltda. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a
              href="#faq"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1"
              id="footer-policy-link"
            >
              <Shield className="h-3 w-3" />
              <span>Privacidade LGPD Assegurada</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
