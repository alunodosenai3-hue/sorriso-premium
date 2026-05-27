/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';

interface AccordionProps {
  items: FAQItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [activeId, setActiveId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {items.map((item) => {
        const isOpen = activeId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-300 backdrop-blur-md ${
              isOpen
                ? 'border-cyan-500/30 bg-slate-900/80 shadow-lg shadow-cyan-500/5'
                : 'border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/30'
            }`}
          >
            <button
              onClick={() => toggleAccordion(item.id)}
              className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left outline-none"
              aria-expanded={isOpen}
              id={`faq-toggle-${item.id}`}
            >
              <div className="flex gap-3">
                <HelpCircle className={`h-5.5 w-5.5 shrink-0 mt-0.5 transition-colors ${isOpen ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span className={`text-base font-bold tracking-tight transition-colors sm:text-lg ${isOpen ? 'text-cyan-300' : 'text-white'}`}>
                  {item.question}
                </span>
              </div>
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-cyan-400/10 text-cyan-400' : 'text-slate-400'}`}>
                <ChevronDown className="h-4.5 w-4.5" />
              </div>
            </button>

            {/* Accordion content with CSS smooth grid transition */}
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-white/5 px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  <p className="border-l-2 border-cyan-500/20 pl-4">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
