import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Car,
  ChevronDown,
  ExternalLink,
  LocateFixed,
  MapPin,
  Maximize2,
  Minimize2,
  Navigation,
  Plane,
} from 'lucide-react';
import { ATTRACTIONS_DATA, HOTEL_INFO } from '../data/hotelData';

interface LocationSectionProps {
  onOpenConcierge?: (topic?: string) => void;
}

type AccordionKey = 'airport' | 'transport' | null;

const OSM_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=80.9585%2C26.8425%2C80.9885%2C26.8605&layer=mapnik&marker=26.85159301613452%2C80.97357093690736';

export function LocationSection({ onOpenConcierge }: LocationSectionProps) {
  const [openAccordion, setOpenAccordion] = useState<AccordionKey>('airport');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapResetKey, setMapResetKey] = useState(0);

  const mapShellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === mapShellRef.current);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = mapShellRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in some embedded sandboxes; fail silently.
    }
  }, []);

  const handleRecenter = useCallback(() => {
    setMapResetKey((prev) => prev + 1);
  }, []);

  const keyLandmarks = ATTRACTIONS_DATA.slice(0, 5);

  return (
    <section
      id="location-section"
      className="bg-[#F5F1E9] py-10 sm:py-28 px-4 sm:px-8 border-t border-[#DED7CA] overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Warm Ivory Editorial Location Information (~42%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#765B45] font-medium">
                Find Us
              </p>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-3xl sm:text-5xl text-[#302C27] mt-2.5 sm:mt-4 leading-[1.08] font-normal"
            >
              A Destination of{' '}
              <em className="italic font-normal text-[#765B45]">Timeless Elegance</em>
            </motion.h2>

            <p className="mt-3 sm:mt-5 text-[14.5px] sm:text-[15px] text-[#777168] leading-[1.65] sm:leading-[1.8]">
              {HOTEL_INFO.locationSummary}
            </p>

            {/* Official Address & Travel Summary */}
            <div className="mt-5 sm:mt-7 bg-[#FFFFFF] border border-[#DED7CA] p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-[0_8px_24px_-16px_rgba(48,44,39,0.08)]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
                    Official Hotel Address
                  </p>
                  <p className="font-serif text-xl text-[#302C27] mt-1">{HOTEL_INFO.name}</p>
                  <address className="not-italic text-sm text-[#777168] mt-1 leading-relaxed">
                    {HOTEL_INFO.address}
                  </address>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DED7CA] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#777168]">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#765B45]">
                    Airport Transfer
                  </span>
                  <span className="mt-0.5 block font-medium text-[#302C27]">
                    Approx. 30 minutes by car
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#8B927C] font-medium">
                    Adjacent Parkland
                  </span>
                  <span className="mt-0.5 block font-medium text-[#302C27]">
                    Ambedkar Memorial Park (0.1 km)
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Navigation CTAs */}
            <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2.5 sm:gap-3.5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                href={HOTEL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-3 sm:py-3.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors text-center"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                href={HOTEL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 sm:py-3.5 bg-transparent text-[#302C27] border border-[#302C27]/70 rounded-[2px] text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase font-semibold hover:border-[#C0A16B] hover:text-[#765B45] transition-colors text-center"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C0A16B] shrink-0" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Expandable Arrival Accordions */}
            <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-3">
              {/* Airport Transfers Accordion */}
              <div className="bg-[#FFFFFF] border border-[#DED7CA]">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'airport' ? null : 'airport'))
                  }
                  aria-expanded={openAccordion === 'airport'}
                  className="w-full px-4 py-3 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-[#F5F1E9]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-9 h-9 bg-[#F5F1E9] border border-[#DED7CA] flex items-center justify-center shrink-0">
                      <Plane className="w-4 h-4 text-[#765B45]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-serif text-lg text-[#302C27]">Airport</p>
                      <p className="text-xs text-[#777168]">
                        Chaudhary Charan Singh International Airport
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C0A16B] shrink-0 transition-transform duration-300 ${
                      openAccordion === 'airport' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {openAccordion === 'airport' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-[#DED7CA] space-y-3 text-sm text-[#777168] leading-relaxed">
                        <p>{HOTEL_INFO.airportTransfer.details}</p>
                        <p className="text-xs text-[#777168]/85">
                          Estimated journey time varies according to departure hour and local
                          traffic conditions.
                        </p>
                        {onOpenConcierge && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenConcierge(
                                'Airport Transfer — Chaudhary Charan Singh International Airport'
                              )
                            }
                            className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors cursor-pointer"
                          >
                            <span>Request Hotel Airport Transfer</span>
                            <span className="w-4 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Local Transport Accordion */}
              <div className="bg-[#FFFFFF] border border-[#DED7CA]">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'transport' ? null : 'transport'))
                  }
                  aria-expanded={openAccordion === 'transport'}
                  className="w-full px-4 py-3 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-[#F5F1E9]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-9 h-9 bg-[#F5F1E9] border border-[#DED7CA] flex items-center justify-center shrink-0">
                      <Car className="w-4 h-4 text-[#8B927C]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-serif text-lg text-[#302C27]">Local Transport</p>
                      <p className="text-xs text-[#777168]">
                        Public taxis &amp; concierge-arranged hotel cars
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C0A16B] shrink-0 transition-transform duration-300 ${
                      openAccordion === 'transport' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {openAccordion === 'transport' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-[#DED7CA] space-y-3 text-sm text-[#777168] leading-relaxed">
                        <p>{HOTEL_INFO.localTransport.details}</p>
                        {onOpenConcierge && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenConcierge('Hotel Car & Chauffeur Service Enquiry')
                            }
                            className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors cursor-pointer"
                          >
                            <span>Arrange Concierge Car Service</span>
                            <span className="w-4 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Clean Interactive Map (~58%) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div
              ref={mapShellRef}
              className={`relative w-full border border-[#DED7CA] bg-[#E7DFD2]/50 shadow-[0_18px_48px_-22px_rgba(48,44,39,0.18)] overflow-hidden ${
                isFullscreen ? 'h-screen w-screen' : 'h-[340px] sm:h-[540px] lg:h-[620px]'
              }`}
            >
              <div className="relative w-full h-full">
                <iframe
                  key={mapResetKey}
                  title="Interactive street map of Taj Mahal, Lucknow in Vipin Khand, Gomti Nagar"
                  src={OSM_EMBED_URL}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleRecenter}
                    aria-label="Recenter map on Taj Mahal, Lucknow"
                    title="Center on hotel"
                    className="w-10 h-10 flex items-center justify-center bg-[#FFFFFF]/95 backdrop-blur-md border border-[#DED7CA] shadow-sm text-[#302C27] hover:bg-[#F5F1E9] transition-colors cursor-pointer"
                  >
                    <LocateFixed className="w-4 h-4 text-[#765B45]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen map' : 'Open fullscreen map'}
                    title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen map'}
                    className="w-10 h-10 flex items-center justify-center bg-[#302C27]/95 border border-[#C0A16B]/60 shadow-sm text-[#F5F1E9] hover:bg-[#765B45] transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto sm:w-[330px] z-10 bg-[#FFFFFF]/96 backdrop-blur-md border border-[#DED7CA] shadow-lg p-3.5 sm:p-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                    Vipin Khand · Gomti Nagar
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl text-[#302C27] mt-0.5 sm:mt-1">
                    {HOTEL_INFO.name}
                  </h3>
                  <p className="text-xs text-[#777168] mt-1 leading-relaxed">
                    {HOTEL_INFO.address}
                  </p>
                  <a
                    href={HOTEL_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 sm:mt-3 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45]"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
                    <span>Open Google Maps Directions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Neighbourhood Proximity Strip */}
            <div className="bg-[#FFFFFF] border border-[#DED7CA] px-4 py-3 sm:px-5 sm:py-4">
              <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pb-2.5 sm:pb-3 border-b border-[#DED7CA]">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
                  Verified Surroundings &amp; Distances
                </span>
                <span className="text-[11px] text-[#777168] hidden sm:inline">
                  Drag or zoom the map to explore Vipin Khand &amp; Gomti Nagar
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 pt-3">
                {keyLandmarks.map((item) => (
                  <div key={item.id} className="space-y-0.5">
                    <p className="text-xs font-medium text-[#302C27] leading-snug">{item.name}</p>
                    <p className="text-[11px] text-[#777168] tabular-nums">{item.distance}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
