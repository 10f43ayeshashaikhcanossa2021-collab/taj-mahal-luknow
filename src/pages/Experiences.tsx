import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import { CinematicMedia } from '../components/CinematicMedia';
import { EVENT_VENUES, EXPERIENCES_DATA, HOTEL_IMAGES } from '../data/hotelData';

interface ExperiencesProps {
  onOpenConcierge: (topic?: string) => void;
}

export function Experiences({ onOpenConcierge }: ExperiencesProps) {
  const [venueFilter, setVenueFilter] = useState<'All' | 'Outdoor' | 'Indoor'>('All');

  const filteredVenues = EVENT_VENUES.filter((v) => {
    if (venueFilter === 'Outdoor') return v.type === 'Outdoor Lawn';
    if (venueFilter === 'Indoor') return v.type !== 'Outdoor Lawn';
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <PageHeader
        eyebrow="Wellness, Recreation & Celebrations"
        title="Experiences & Gatherings"
        subtitle="Rejuvenate at J Wellness Circle, stroll beside our landscaped gardens and outdoor pool, or host milestone weddings and leadership summits across 40,000 sq. ft. of lawns and ballrooms."
        image={HOTEL_IMAGES.wellness}
        imageAlt="J Wellness Circle sanctuary at Taj Mahal, Lucknow"
      />

      {/* Wellness & Recreation (Warm Ivory) */}
      <section className="bg-[#F5F1E9] py-8 sm:py-24 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto space-y-7 sm:space-y-14">
          <SectionHeading
            eyebrow="Sanctuary & Leisure"
            title="Holistic Wellness & Riverside Recreation"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
            {EXPERIENCES_DATA.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="bg-[#FFFFFF] border border-[#DED7CA] flex flex-col justify-between overflow-hidden shadow-[0_8px_28px_-18px_rgba(48,44,39,0.1)]"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#E7DFD2] overflow-hidden">
                    <CinematicMedia
                      sources={exp.gallery}
                      alt={exp.title}
                      title={exp.title}
                      kenBurns="gentle"
                      intervalMs={5800 + idx * 450}
                      showControls
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-5 sm:p-8">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-[#8B927C] font-semibold">
                      {exp.category} · {exp.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#302C27] mt-1.5 sm:mt-2">
                      {exp.title}
                    </h3>
                    <p className="mt-2 sm:mt-3 text-sm text-[#777168] leading-[1.65] sm:leading-[1.7]">{exp.description}</p>
                    <ul className="mt-4 pt-4 sm:mt-5 sm:pt-5 border-t border-[#DED7CA] space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#302C27]">
                      {exp.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-5 sm:px-8 pb-5 sm:pb-7">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenConcierge(
                        exp.category === 'Wellness'
                          ? 'J Wellness Circle Appointment'
                          : 'Airport Transfer & Concierge'
                      )
                    }
                    className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] cursor-pointer"
                  >
                    <span>Concierge Enquiry</span>
                    <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Celebrations & Event Venues (Soft Sand) */}
      <section className="bg-[#E7DFD2] text-[#302C27] py-8 sm:py-24 px-4 sm:px-8 border-t border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
            <SectionHeading
              eyebrow="Weddings & Conferences"
              title="Celebration Lawns & Banquet Halls"
              subtitle="Five distinctive indoor and outdoor spaces tailored for grand receptions, diplomatic summits, and intimate family ceremonies."
            />

            <div className="flex items-center gap-2" role="tablist" aria-label="Filter event venues">
              {(['All', 'Outdoor', 'Indoor'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={venueFilter === tab}
                  onClick={() => setVenueFilter(tab)}
                  className={`px-4 py-2 rounded-[2px] text-xs tracking-[0.15em] uppercase font-medium transition-colors cursor-pointer ${
                    venueFilter === tab
                      ? 'bg-[#C0A16B] text-[#302C27] font-semibold'
                      : 'bg-[#FFFFFF] border border-[#DED7CA] text-[#765B45] hover:border-[#C0A16B] hover:text-[#302C27]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredVenues.map((venue, idx) => (
              <motion.div
                key={venue.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#FFFFFF] border border-[#DED7CA] hover:border-[#C0A16B] transition-colors overflow-hidden flex flex-col justify-between shadow-[0_8px_28px_-18px_rgba(48,44,39,0.1)]"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#F5F1E9] overflow-hidden">
                    <CinematicMedia
                      sources={[venue.image]}
                      alt={venue.name}
                      title={venue.name}
                      kenBurns="gentle"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-5 pb-0 sm:p-7 sm:pb-0">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-[#765B45] font-medium">
                      {venue.type}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#302C27] mt-1.5 sm:mt-2">{venue.name}</h3>
                    <p className="mt-1.5 sm:mt-2 text-xs text-[#777168] tabular-nums">
                      {venue.areaOrSetup}
                    </p>
                    <p className="mt-2.5 sm:mt-4 text-sm text-[#777168] leading-[1.65] sm:leading-[1.7]">
                      {venue.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 mt-4 pt-4 sm:p-7 sm:mt-6 sm:pt-5 border-t border-[#DED7CA]">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#765B45] font-medium">
                    Capacity
                  </p>
                  <p className="text-sm text-[#302C27] mt-1 tabular-nums">{venue.capacity}</p>
                  <button
                    type="button"
                    onClick={() => onOpenConcierge('Weddings, Celebrations & Banquets')}
                    className="mt-4 sm:mt-5 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] cursor-pointer"
                  >
                    <span>Plan Your Event</span>
                    <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
