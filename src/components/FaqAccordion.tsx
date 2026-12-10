import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../data/hotelData';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#DED7CA] border-y border-[#DED7CA]">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="py-3.5 sm:py-6">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              id={`faq-btn-${faq.id}`}
              className="w-full flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group"
            >
              <div>
                <span className="block text-[11px] tracking-[0.18em] uppercase text-[#765B45] mb-1">
                  {faq.category}
                </span>
                <span className="font-serif text-lg sm:text-2xl text-[#302C27] group-hover:text-[#765B45] transition-colors">
                  {faq.question}
                </span>
              </div>
              <span
                className="w-9 h-9 shrink-0 flex items-center justify-center border border-[#DED7CA] group-hover:border-[#C0A16B] text-[#302C27] transition-colors mt-1"
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${faq.id}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-2.5 sm:pt-4 pr-2 sm:pr-10 text-sm sm:text-base text-[#777168] leading-[1.65] sm:leading-[1.75] max-w-3xl">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
