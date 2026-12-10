import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import { HeroSection } from '../components/HeroSection';
import { BookingBar } from '../components/BookingBar';
import { SectionHeading } from '../components/SectionHeading';
import { RoomCard } from '../components/RoomCard';
import { DiningCard } from '../components/DiningCard';
import { GalleryShowcase } from '../components/GalleryShowcase';
import { LocationSection } from '../components/LocationSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { CinematicMedia } from '../components/CinematicMedia';

import {
  EVENT_VENUES,
  EXPERIENCES_DATA,
  FAQS_DATA,
  HOTEL_HIGHLIGHTS,
  HOTEL_IMAGES,
  HOTEL_INFO,
  OFFERS_DATA,
} from '../data/hotelData';
import { ROOMS_DATA } from '../data/roomsData';
import { DINING_DATA } from '../data/diningData';

interface HomeProps {
  onOpenBooking: () => void;
  onOpenConcierge: (topic?: string) => void;
}

export function Home({ onOpenBooking, onOpenConcierge }: HomeProps) {
  const introRef = useRef<HTMLElement>(null);
  const bookingRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [carouselResetKey, setCarouselResetKey] = useState(0);
  const [selectedVenueId, setSelectedVenueId] = useState(EVENT_VENUES[0].id);

  const loopedRooms = [...ROOMS_DATA, ...ROOMS_DATA];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        swiperRef.current?.slideNext(1200);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, carouselResetKey]);

  const selectedVenue =
    EVENT_VENUES.find((v) => v.id === selectedVenueId) || EVENT_VENUES[0];

  const scrollToIntro = () => {
    introRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* SECTION 1 – Cinematic Hero */}
      <HeroSection onExploreClick={scrollToIntro} onBookStayClick={scrollToBooking} />

      {/* Elevated Seam-Overlapping Booking Strip */}
      <section
        ref={bookingRef}
        id="booking-bar"
        aria-label="Check Room Availability"
        className="bg-[#F5F1E9] px-4 sm:px-8 relative z-20"
      >
        <div className="max-w-[1380px] mx-auto -mt-6 sm:-mt-12 pb-3 sm:pb-6">
          <BookingBar
            variant="inline"
            onOpenConcierge={() => onOpenConcierge('Room Reservation Assistance')}
          />
        </div>
      </section>

      {/* SECTION 2 – Hotel Introduction (Warm Ivory) */}
      <section
        ref={introRef}
        id="hotel-introduction"
        className="bg-[#F5F1E9] py-10 sm:py-28 px-4 sm:px-8"
      >
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(6% 0 6% 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 overflow-hidden bg-[#FFFFFF] relative p-1.5 sm:p-2 border border-[#DED7CA] shadow-[0_16px_40px_-22px_rgba(48,44,39,0.14)]"
          >
            <div className="w-full h-full min-h-[240px] sm:min-h-[360px] lg:min-h-[540px] overflow-hidden relative">
              <CinematicMedia
                sources={[
                  HOTEL_IMAGES.lobby,
                  HOTEL_IMAGES.interiorSalon,
                  HOTEL_IMAGES.entranceArchway,
                ]}
                alt="Grand marble and sandstone arched lobby at Taj Mahal, Lucknow"
                title="Grand Lobby · Taj Mahal, Lucknow"
                kenBurns="cinematic"
                intervalMs={5800}
                showControls
                className="w-full h-full min-h-[240px] sm:min-h-[360px] lg:min-h-[540px]"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <SectionHeading
              eyebrow="The Sanctuary · Gomti Nagar"
              title={
                <>
                  An Heirloom of <em className="italic font-normal text-[#765B45]">Awadhi Grace</em>{' '}
                  &amp; Modern Luxury
                </>
              }
              subtitle="Resting beside the serene waters of the Gomti River in Vipin Khand, Taj Mahal, Lucknow captures the refined poise of the City of Nawabs."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-[14.5px] sm:text-base text-[#777168] leading-[1.65] sm:leading-[1.8] max-w-[60ch]"
            >
              <p>
                Behind its symmetrical sandstone arches and sculpted colonnades lie 98 thoughtfully
                crafted guest rooms and 10 spacious suites, framed by tranquil landscaped gardens,
                a private man-made lake, and an expansive swimming pool.
              </p>
              <p>
                Whether arriving for diplomacy, timeless heritage exploration, or celebratory
                gatherings, every stay is shaped by Taj’s signature warmth and Lucknow’s legendary
                culture of tehzeeb.
              </p>
            </motion.div>

            <div className="mt-6 pt-5 sm:mt-9 sm:pt-7 border-t border-[#DED7CA] grid grid-cols-3 gap-3 sm:gap-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45]">
                  Check-In
                </p>
                <p className="font-serif text-xl sm:text-3xl text-[#302C27] mt-1 tabular-nums">
                  {HOTEL_INFO.checkInTime}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45]">
                  Check-Out
                </p>
                <p className="font-serif text-xl sm:text-3xl text-[#302C27] mt-1 tabular-nums">
                  {HOTEL_INFO.checkOutTime}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45]">
                  Airport
                </p>
                <p className="font-serif text-xl sm:text-3xl text-[#302C27] mt-1 tabular-nums">
                  20 – 21 km
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Rooms &amp; Suites</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#location-section"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 bg-transparent border border-[#302C27]/75 text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:border-[#C0A16B] hover:text-[#765B45] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Directions &amp; Vicinity</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – Hotel Highlights (Pure White) */}
      <section className="bg-[#FFFFFF] py-10 sm:py-24 px-4 sm:px-8 border-y border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-7 sm:mb-14">
            <SectionHeading
              eyebrow="Verified Property Highlights"
              title={
                <>
                  Crafted Proportions <em className="italic font-normal text-[#765B45]">Across Every Stay</em>
                </>
              }
            />
            <p className="text-sm text-[#777168] max-w-md leading-[1.65] sm:leading-[1.75]">
              Every aspect of Taj Mahal, Lucknow pairs enduring architectural restraint with
              purposeful comfort.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#DED7CA]">
            {HOTEL_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="py-4 sm:py-8 odd:pr-3 even:pl-3 odd:sm:pr-6 even:sm:pl-6 even:border-l even:border-[#DED7CA] [&:nth-child(n+3)]:border-t [&:nth-child(n+3)]:border-[#DED7CA] lg:[&:nth-child(n+3)]:border-t-0 lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:border-l lg:border-[#DED7CA] lg:first:border-l-0 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[#765B45] tabular-nums">
                    {item.index}.
                  </span>
                  <div className="mt-2 sm:mt-5 flex items-baseline gap-1.5 sm:gap-2.5 flex-wrap">
                    <span className="font-serif text-3xl sm:text-5xl text-[#302C27] tabular-nums">
                      {item.metric}
                    </span>
                    <span className="text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#C0A16B] font-semibold">
                      {item.unit}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#302C27] mt-2 sm:mt-4">{item.title}</h3>
                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#777168] leading-[1.6] sm:leading-[1.75]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 – Rooms & Suites (Soft Sand) */}
      <section className="bg-[#E7DFD2] py-10 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12">
            <SectionHeading
              eyebrow="Accommodations · 98 Rooms & 10 Suites"
              title={
                <>
                  Rooms &amp; Suites of <em className="italic font-normal text-[#765B45]">Quiet Distinction</em>
                </>
              }
              subtitle="Adorned with fine art finishes, dark carved wood joinery, and tranquil views overlooking the landscaped gardens or swimming pool."
            />

            <div className="flex items-center justify-between sm:justify-start gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    swiperRef.current?.slidePrev(900);
                    setCarouselResetKey((k) => k + 1);
                  }}
                  aria-label="Previous room category"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFFFFF] border border-[#DED7CA] flex items-center justify-center text-[#302C27] hover:bg-[#C0A16B] hover:border-[#C0A16B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    swiperRef.current?.slideNext(900);
                    setCarouselResetKey((k) => k + 1);
                  }}
                  aria-label="Next room category"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFFFFF] border border-[#DED7CA] flex items-center justify-center text-[#302C27] hover:bg-[#C0A16B] hover:border-[#C0A16B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 sm:pl-4 sm:border-l sm:border-[#302C27]/20 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap"
              >
                <span>All Categories</span>
                <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveRoomIndex(swiper.realIndex % ROOMS_DATA.length);
            }}
            onTouchEnd={() => {
              setCarouselResetKey((k) => k + 1);
            }}
            loop
            speed={1200}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1200: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="!pb-4 sm:!pb-6"
          >
            {loopedRooms.map((room, idx) => (
              <SwiperSlide key={`${room.id}-${idx}`} className="!h-auto flex">
                <div className="w-full flex">
                  <RoomCard room={room} index={idx} disableRevealAnimation />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            className="mt-4 sm:mt-6 flex items-center justify-center gap-2.5"
            aria-label="Room categories pagination"
          >
            {ROOMS_DATA.map((room, idx) => {
              const isActive = idx === activeRoomIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => {
                    swiperRef.current?.slideToLoop(idx, 900);
                    setCarouselResetKey((k) => k + 1);
                  }}
                  aria-label={`View ${room.name}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-[2px] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-10 bg-[#C0A16B] opacity-100'
                      : 'w-6 bg-[#C0A16B] opacity-35 hover:opacity-70'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 – Dining Experiences (Warm Ivory Editorial) */}
      <section className="bg-[#F5F1E9] py-10 sm:py-28 px-4 sm:px-8 border-t border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-6 sm:mb-14">
            <SectionHeading
              eyebrow="Culinary Heritage"
              title={
                <>
                  The Flavours of <em className="italic font-normal text-[#765B45]">Awadh</em> &amp;
                  the World
                </>
              }
              subtitle="From authentic slow-cooked dum recipes at Oudhyana to sunlit all-day dining at Sahib Café, botanical cocktails at Saqi, and seasonal poolside Alfresco."
            />
            <Link
              to="/dining"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>All Dining Venues</span>
              <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-9 lg:gap-7 xl:gap-9 items-stretch">
            {DINING_DATA.map((venue, idx) => (
              <DiningCard key={venue.id} venue={venue} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – Experiences & Facilities (Pure White) */}
      <section className="bg-[#FFFFFF] py-10 sm:py-28 px-4 sm:px-8 border-y border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12">
            <SectionHeading
              eyebrow="Leisure & Recreation"
              title={
                <>
                  Unwind Across Lush{' '}
                  <em className="italic font-normal text-[#765B45]">Riverside Grounds</em>
                </>
              }
              subtitle="Mornings along our lakeside jogging track, tranquil afternoons beside the palm-lined swimming pool, and soulful evening musical recitals."
            />
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Experiences</span>
              <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
            <div className="lg:col-span-7 overflow-hidden bg-[#F5F1E9] p-1.5 sm:p-2 border border-[#DED7CA]">
              <div className="w-full h-full min-h-[220px] sm:min-h-[340px] overflow-hidden">
                <CinematicMedia
                  sources={EXPERIENCES_DATA[1].gallery}
                  alt="Outdoor swimming pool and landscaped palm gardens at Taj Mahal, Lucknow"
                  title="Pool & Gardens · Taj Mahal, Lucknow"
                  kenBurns="cinematic"
                  intervalMs={5600}
                  showControls
                  className="w-full h-full min-h-[220px] sm:min-h-[340px]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-6">
              {EXPERIENCES_DATA.slice(1).map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#F5F1E9] border border-[#DED7CA] p-5 sm:p-8 flex-1 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#8B927C] font-semibold">
                      {exp.category} · {exp.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#302C27] mt-1.5 sm:mt-2">
                      {exp.title}
                    </h3>
                    <p className="mt-2 sm:mt-3 text-sm text-[#777168] leading-[1.65] sm:leading-[1.75]">{exp.description}</p>
                    <ul className="mt-4 pt-3.5 sm:mt-5 sm:pt-4 border-t border-[#DED7CA] space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#302C27]/85">
                      {exp.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-3">
                          <span className="w-3 h-[1px] bg-[#C0A16B] shrink-0" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – Wellness: J Wellness Circle (Soft Sand) */}
      <section className="bg-[#E7DFD2] py-10 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
            <SectionHeading
              eyebrow="Holistic Rejuvenation"
              title={
                <>
                  J Wellness <em className="italic font-normal text-[#765B45]">Circle</em>
                </>
              }
              subtitle={EXPERIENCES_DATA[0].subtitle}
            />
            <p className="mt-3 sm:mt-5 text-[14.5px] sm:text-base text-[#777168] leading-[1.65] sm:leading-[1.8]">
              {EXPERIENCES_DATA[0].description}
            </p>
            <ul className="mt-4 pt-4 sm:mt-7 sm:pt-6 border-t border-[#302C27]/15 space-y-2 sm:space-y-2.5 text-sm text-[#302C27]">
              {EXPERIENCES_DATA[0].details.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-3 h-[1px] bg-[#8B927C] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 sm:mt-9 flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/experiences"
                className="px-5 py-3 sm:px-7 sm:py-3.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore Wellness
              </Link>
              <button
                type="button"
                onClick={() => onOpenConcierge('J Wellness Circle Appointment')}
                className="px-5 py-3 sm:px-7 sm:py-3.5 bg-transparent border border-[#302C27]/75 text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:border-[#C0A16B] hover:text-[#765B45] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Spa Appointment Enquiry
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(6% 0 6% 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 overflow-hidden bg-[#FFFFFF] p-1.5 sm:p-2 border border-[#DED7CA] order-1 lg:order-2 shadow-[0_16px_40px_-22px_rgba(48,44,39,0.14)]"
          >
            <div className="w-full h-full min-h-[220px] sm:min-h-[340px] lg:min-h-[500px] overflow-hidden">
              <CinematicMedia
                sources={EXPERIENCES_DATA[0].gallery}
                alt="White-marble outdoor pool and wellness sanctuary at Taj Mahal, Lucknow"
                title="Wellness & Outdoor Pool · Taj Mahal, Lucknow"
                kenBurns="cinematic"
                intervalMs={5800}
                showControls
                className="w-full h-full min-h-[220px] sm:min-h-[340px] lg:min-h-[500px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8 – Celebrations & Events (Pure White) */}
      <section className="bg-[#FFFFFF] text-[#302C27] py-10 sm:py-28 px-4 sm:px-8 border-y border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-14">
            <SectionHeading
              eyebrow="Weddings, Conferences & Galas"
              title={
                <>
                  Grand Celebrations &amp;{' '}
                  <em className="italic font-normal text-[#765B45]">Royal Gatherings</em>
                </>
              }
              subtitle="From the 40,000 sq. ft. Pool Lawns and Gulistan Lawns to The Crystal Room ballroom and Mehfil, every occasion is orchestrated with Taj poise."
            />
            <button
              type="button"
              onClick={() => onOpenConcierge('Weddings, Celebrations & Banquets')}
              className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Request Event Proposal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#DED7CA] border-y border-[#DED7CA]">
              {EVENT_VENUES.map((venue) => {
                const active = venue.id === selectedVenue.id;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => setSelectedVenueId(venue.id)}
                    className={`py-3 px-4 sm:py-4 sm:px-5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      active ? 'bg-[#F5F1E9]' : 'hover:bg-[#F5F1E9]/60'
                    }`}
                  >
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                        {venue.type}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#302C27] mt-0.5">{venue.name}</h3>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        active ? 'text-[#C0A16B] translate-x-1' : 'text-[#777168]/50'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#F5F1E9] border border-[#DED7CA] flex flex-col overflow-hidden">
              <div className="w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#E7DFD2] relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedVenue.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <CinematicMedia
                      sources={[selectedVenue.image]}
                      alt={selectedVenue.name}
                      title={selectedVenue.name}
                      kenBurns="gentle"
                      className="w-full h-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                    {selectedVenue.type} · {selectedVenue.areaOrSetup}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#302C27] mt-1.5 sm:mt-2">
                    {selectedVenue.name}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] text-[#777168] leading-[1.65] sm:leading-[1.75]">
                    {selectedVenue.description}
                  </p>

                  <div className="mt-4 pt-4 sm:mt-6 sm:pt-5 border-t border-[#DED7CA] grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                        Guest Capacity
                      </p>
                      <p className="mt-1 text-sm text-[#302C27] tabular-nums">
                        {selectedVenue.capacity}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                        Ideal Occasions
                      </p>
                      <p className="mt-1 text-sm text-[#302C27]">
                        {selectedVenue.idealFor.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 sm:mt-7 sm:pt-5 border-t border-[#DED7CA] flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenConcierge('Weddings, Celebrations & Banquets')}
                    className="px-5 py-2.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                  <Link
                    to="/experiences"
                    className="px-5 py-2.5 bg-transparent border border-[#302C27]/70 text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold hover:border-[#C0A16B] hover:text-[#765B45] transition-colors"
                  >
                    All Venues
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 – Special Offers (Warm Ivory) */}
      <section className="bg-[#F5F1E9] py-10 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-14">
            <SectionHeading
              eyebrow="Official Taj Privileges"
              title={
                <>
                  Curated Stays &amp;{' '}
                  <em className="italic font-normal text-[#765B45]">Seasonal Offers</em>
                </>
              }
              subtitle="Genuine packages available directly through Taj Hotels—complete with transparent inclusions and flexible official booking terms."
            />
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Terms &amp; All Offers</span>
              <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-7">
            {OFFERS_DATA.map((offer, idx) => (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] border-t-2 border-t-[#C0A16B] border-x border-b border-[#DED7CA] shadow-[0_8px_28px_-18px_rgba(48,44,39,0.1)] p-5 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                    {offer.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#302C27] mt-1.5 sm:mt-2 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="mt-2 sm:mt-3 text-sm text-[#777168] leading-[1.65] sm:leading-[1.75]">{offer.summary}</p>
                  <ul className="mt-4 pt-4 sm:mt-6 sm:pt-5 border-t border-[#DED7CA] space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-[#302C27]/85">
                    {offer.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3">
                        <span className="w-3 h-[1px] bg-[#C0A16B] shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 sm:mt-8 sm:pt-5 border-t border-[#DED7CA] flex items-center justify-between gap-3">
                  <Link
                    to="/offers"
                    className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#765B45] hover:text-[#302C27]"
                  >
                    Terms &amp; Details
                  </Link>
                  <a
                    href={offer.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    <span>Book Offer</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 – Gallery (Heritage Charcoal Photography Showcase) */}
      <section className="bg-[#302C27] text-[#F5F1E9] py-10 sm:py-28 px-4 sm:px-8 border-t border-[#C0A16B]/20">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
            <SectionHeading
              theme="dark"
              eyebrow="Visual Chronicle"
              title={
                <>
                  Inside <em className="italic font-normal text-[#E7DFD2]">Taj Mahal, Lucknow</em>
                </>
              }
              subtitle="Select any category to explore architecture, guest suites, Awadhi dining, manicured gardens, and wellness spaces."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#C0A16B] hover:text-[#F5F1E9] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Full Screen Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <GalleryShowcase compact theme="dark" />
        </div>
      </section>

      {/* SECTION 11 – Location & Directions (Warm Ivory) */}
      <LocationSection onOpenConcierge={onOpenConcierge} />

      {/* SECTION 12 – Guest Recognition & Taj Heritage (Soft Sand) */}
      <section className="bg-[#E7DFD2] py-10 sm:py-24 px-4 sm:px-8 border-t border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="The Taj Standard · IHCL"
              title={
                <>
                  Grounded in <em className="italic font-normal text-[#765B45]">Authentic</em>{' '}
                  Guest Care
                </>
              }
              subtitle="Rather than publishing unverified guest quotes, we invite prospective guests to review verified guest feedback directly on TajHotels.com."
            />
            <p className="mt-3 sm:mt-5 text-[14.5px] sm:text-[15px] text-[#777168] leading-[1.65] sm:leading-[1.8] max-w-xl">
              As part of the Indian Hotels Company Limited (IHCL) portfolio, Taj Mahal, Lucknow
              upholds Taj’s century-old tradition of sincere hospitality—consistently appreciated by
              travellers for the warmth of its associates, the heritage recipes of Oudhyana, and the
              calm privacy of its Gomti Nagar lawns.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#DED7CA] p-5 sm:p-10 space-y-4 sm:space-y-6 shadow-[0_8px_28px_-18px_rgba(48,44,39,0.1)]">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
              Verified Guest Pillars
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-3 border-t border-[#DED7CA]">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#302C27]">Awadhi Culinary Craft</h3>
                <p className="text-xs sm:text-sm text-[#777168] mt-1 sm:mt-1.5 leading-relaxed">
                  Renowned for slow-cooked Dum Pukht dishes and royal Nawabi hospitality at
                  Oudhyana.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#302C27]">Gomti Nagar Serenity</h3>
                <p className="text-xs sm:text-sm text-[#777168] mt-1 sm:mt-1.5 leading-relaxed">
                  Tranquil gardens, man-made lake jogging trail, and direct adjacency to Ambedkar
                  Memorial Park.
                </p>
              </div>
            </div>
            <div className="pt-4 sm:pt-5 border-t border-[#DED7CA] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <span className="text-xs text-[#777168]">
                Read verified guest stays on the official Taj portal
              </span>
              <a
                href={HOTEL_INFO.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] whitespace-nowrap"
              >
                <span>Official Taj Property Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 – FAQs (Pure White) */}
      <section id="faq-section" className="bg-[#FFFFFF] py-10 sm:py-28 px-4 sm:px-8 border-t border-[#DED7CA]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Guest Information"
              title="Frequently Asked Questions"
              subtitle="Essential verified guidance for planning your stay, dining reservations, airport transfers, and celebrations."
            />
            <div className="mt-5 sm:mt-8">
              <button
                type="button"
                onClick={() => onOpenConcierge('Room Reservation Assistance')}
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors cursor-pointer"
              >
                <span>Ask Our Concierge</span>
                <ArrowRight className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS_DATA} />
          </div>
        </div>
      </section>

      {/* SECTION 14 – Final CTA with Architectural Arch Frame */}
      <section className="relative bg-[#302C27] text-[#F5F1E9] py-12 sm:py-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <CinematicMedia
            sources={[
              HOTEL_IMAGES.exterior,
              HOTEL_IMAGES.facadeBanner,
              HOTEL_IMAGES.courtyardGardens,
            ]}
            alt="Evening twilight view of Taj Mahal, Lucknow palace facade"
            kenBurns="cinematic"
            hoverZoom={false}
            intervalMs={6800}
            className="w-full h-full bg-[#302C27]"
            imgClassName="object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#302C27] via-[#302C27]/65 to-[#302C27]/70 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center border border-[#C0A16B]/45 rounded-t-[110px] sm:rounded-t-[180px] px-5 pt-12 pb-8 sm:px-8 sm:pt-20 sm:pb-14 bg-[#302C27]/50 backdrop-blur-[2px]">
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#C0A16B] font-medium mb-3 sm:mb-4">
            Taj Mahal, Lucknow
          </p>
          <h2 className="font-serif font-normal text-[#FFFFFF] text-[clamp(2rem,4.4vw,3.85rem)] leading-[1.08]">
            Begin Your <em className="italic font-normal text-[#E7DFD2]">Lucknow Sojourn</em>
          </h2>
          <p className="mt-3 sm:mt-5 text-[14.5px] sm:text-base text-[#E7DFD2]/90 leading-[1.65] sm:leading-[1.75] max-w-lg mx-auto">
            Reserve directly through official Taj channels or connect with our Gomti Nagar
            concierge desk for tailored stay and celebration arrangements.
          </p>
          <div className="mt-6 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-[#cfb37f] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              Book Your Stay
            </button>
            <button
              type="button"
              onClick={() => onOpenConcierge('Room Reservation Assistance')}
              className="px-6 py-3.5 sm:px-8 sm:py-4 border border-[#FFFFFF]/65 text-[#FFFFFF] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-medium hover:border-[#C0A16B] hover:text-[#C0A16B] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              Contact Concierge
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
