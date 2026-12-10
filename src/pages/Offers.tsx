import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { HOTEL_IMAGES, OFFERS_DATA } from '../data/hotelData';

export function Offers() {
  const [expandedTermsId, setExpandedTermsId] = useState<string | null>(OFFERS_DATA[0].id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <PageHeader
        eyebrow="Official Taj Privileges"
        title="Special Offers & Packages"
        subtitle="Explore verified packages offered directly by Taj Hotels for stays at Taj Mahal, Lucknow—without hidden markups or invented discounts."
        image={HOTEL_IMAGES.gardensPool}
        imageAlt="Poolside terrace and gardens at Taj Mahal, Lucknow"
      />

      <section className="bg-[#F5F1E9] py-8 sm:py-24 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto space-y-5 sm:space-y-8">
          {OFFERS_DATA.map((offer, idx) => {
            const termsOpen = expandedTermsId === offer.id;
            return (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] border-t-2 border-t-[#C0A16B] border-x border-b border-[#DED7CA] p-5 sm:p-10 shadow-[0_8px_28px_-18px_rgba(48,44,39,0.1)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
                  <div className="lg:col-span-7">
                    <span className="text-xs tracking-[0.2em] uppercase text-[#765B45] font-medium">
                      {offer.subtitle}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-4xl text-[#302C27] mt-1.5 sm:mt-2">
                      {offer.title}
                    </h2>
                    <p className="mt-2.5 sm:mt-4 text-[14.5px] sm:text-base text-[#777168] leading-[1.65] sm:leading-[1.75]">
                      {offer.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-[#E7DFD2]/60 border border-[#DED7CA] p-4 sm:p-6">
                    <h3 className="text-xs tracking-[0.18em] uppercase text-[#302C27] font-semibold font-sans mb-2.5 sm:mb-3">
                      Package Inclusions
                    </h3>
                    <ul className="space-y-2 sm:space-y-2.5 text-sm text-[#302C27]">
                      {offer.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={offer.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 sm:mt-6 w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-xs tracking-[0.15em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors"
                    >
                      <span>Check Rates on TajHotels.com</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Terms & Conditions Toggle */}
                <div className="mt-4 pt-4 sm:mt-6 sm:pt-5 border-t border-[#DED7CA]">
                  <button
                    type="button"
                    onClick={() => setExpandedTermsId(termsOpen ? null : offer.id)}
                    aria-expanded={termsOpen}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-medium text-[#765B45] hover:text-[#302C27] cursor-pointer"
                  >
                    <span>Terms &amp; Conditions</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C0A16B] transition-transform ${
                        termsOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {termsOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden mt-4 space-y-1.5 text-xs sm:text-sm text-[#777168] pl-1"
                      >
                        {offer.terms.map((term) => (
                          <li key={term}>— {term}</li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
