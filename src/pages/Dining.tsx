import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CinematicMedia } from '../components/CinematicMedia';
import { HOTEL_IMAGES } from '../data/hotelData';
import { DINING_DATA } from '../data/diningData';

interface DiningProps {
  onOpenConcierge: (topic?: string) => void;
}

export function Dining({ onOpenConcierge }: DiningProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <PageHeader
        eyebrow="Culinary Craft · Four Distinct Venues"
        title="Dining at Taj Mahal, Lucknow"
        subtitle="From authentic slow-cooked Awadhi gastronomy at Oudhyana to all-day global fare at Sahib Café, colonial-style evenings at Saqi, and seasonal poolside Alfresco."
        image={HOTEL_IMAGES.oudhyana}
        imageAlt="Oudhyana royal Awadhi dining room at Taj Mahal, Lucknow"
      />

      <section className="bg-[#F5F1E9] py-8 sm:py-24 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto space-y-7 sm:space-y-24">
          {DINING_DATA.map((venue, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={venue.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-0 sm:gap-8 lg:gap-12 items-stretch bg-[#FFFFFF] border border-[#DED7CA] shadow-[0_12px_36px_-22px_rgba(48,44,39,0.1)]"
              >
                <div
                  className={`group lg:col-span-6 overflow-hidden bg-[#E7DFD2] min-h-[220px] sm:min-h-[320px] lg:min-h-[440px] ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <CinematicMedia
                    sources={venue.gallery}
                    alt={`${venue.name} interior`}
                    title={venue.name}
                    kenBurns="cinematic"
                    intervalMs={5600 + idx * 450}
                    showControls
                    className="w-full h-full min-h-[220px] sm:min-h-[320px] lg:min-h-[440px]"
                    imgClassName={`object-cover ${venue.focalClass}`}
                  />
                </div>

                <div
                  className={`lg:col-span-6 p-5 sm:p-10 lg:p-12 flex flex-col justify-between ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#765B45] font-medium">
                      <span>{venue.cuisine}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{venue.serviceWindow}</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl text-[#302C27] mt-1.5 sm:mt-2">
                      {venue.name}
                    </h2>
                    <p className="mt-1.5 sm:mt-2 font-serif italic text-base sm:text-lg text-[#765B45]">
                      {venue.tagline}
                    </p>
                    <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[15px] text-[#777168] leading-[1.65] sm:leading-[1.75]">
                      {venue.description}
                    </p>

                    <div className="mt-4 pt-4 sm:mt-6 sm:pt-6 border-t border-[#DED7CA]">
                      <p className="text-[11px] tracking-[0.18em] uppercase text-[#765B45] mb-2 sm:mb-3">
                        Setting · {venue.seatingStyle}
                      </p>
                      <ul className="space-y-1.5 sm:space-y-2 text-sm text-[#302C27]">
                        {venue.signatureHighlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#C0A16B] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 sm:mt-8 sm:pt-6 border-t border-[#DED7CA] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenConcierge('Dining Table (Oudhyana / Sahib Café / Saqi)')
                      }
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-xs tracking-[0.15em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    >
                      <span>Request Table Reservation</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#777168]">
                      Direct Desk: +91 522 671 1000
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
