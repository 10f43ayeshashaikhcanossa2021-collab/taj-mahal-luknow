import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SCENES, HeroScene } from '../data/hotelData';

function getHeroMotion(dir: HeroScene['motionDirection']) {
  switch (dir) {
    case 'pan-right':
      return {
        initial: { scale: 1.08, x: '-2%', y: '0%' },
        animate: { scale: 1.08, x: '2%', y: '0%' },
      };
    case 'pan-left':
      return {
        initial: { scale: 1.08, x: '2%', y: '0%' },
        animate: { scale: 1.08, x: '-2%', y: '0%' },
      };
    case 'zoom-out':
      return {
        initial: { scale: 1.1, x: '0%', y: '0%' },
        animate: { scale: 1.02, x: '0%', y: '0%' },
      };
    case 'drift-up':
      return {
        initial: { scale: 1.08, x: '0%', y: '2%' },
        animate: { scale: 1.08, x: '0%', y: '-2%' },
      };
    case 'zoom-in':
    default:
      return {
        initial: { scale: 1.02, x: '0%', y: '0%' },
        animate: { scale: 1.1, x: '0%', y: '0%' },
      };
  }
}

interface HeroSectionProps {
  onExploreClick: () => void;
  onBookStayClick: () => void;
}

export function HeroSection({ onExploreClick, onBookStayClick }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isIndicatorHidden, setIsIndicatorHidden] = useState(false);

  const { scrollY } = useScroll();
  const indicatorOpacity = useTransform(scrollY, [0, 140], [1, 0]);
  const indicatorY = useTransform(scrollY, [0, 140], [0, 10]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const hidden = latest > 110;
    if (hidden !== isIndicatorHidden) {
      setIsIndicatorHidden(hidden);
    }
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  const currentScene = HERO_SCENES[activeSceneIndex];
  const heroMotion = getHeroMotion(currentScene.motionDirection);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handlePrevScene = () => {
    setActiveSceneIndex((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  };

  const handleNextScene = () => {
    setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
  };

  return (
    <section
      aria-label="Taj Mahal Lucknow Cinematic Hero"
      className="relative w-full min-h-[78vh] sm:min-h-[90vh] lg:min-h-screen flex flex-col justify-end overflow-hidden bg-[#302C27]"
    >
      {/* Full-Bleed Architectural Footage Showcase */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{
              opacity: 0,
              scale: prefersReducedMotion ? 1 : heroMotion.initial.scale,
              x: prefersReducedMotion ? '0%' : heroMotion.initial.x,
              y: prefersReducedMotion ? '0%' : heroMotion.initial.y,
            }}
            animate={{
              opacity: 1,
              scale:
                isPlaying && !prefersReducedMotion
                  ? heroMotion.animate.scale
                  : prefersReducedMotion
                  ? 1
                  : heroMotion.initial.scale,
              x:
                isPlaying && !prefersReducedMotion
                  ? heroMotion.animate.x
                  : prefersReducedMotion
                  ? '0%'
                  : heroMotion.initial.x,
              y:
                isPlaying && !prefersReducedMotion
                  ? heroMotion.animate.y
                  : prefersReducedMotion
                  ? '0%'
                  : heroMotion.initial.y,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.35, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 7.4, ease: 'linear' },
              x: { duration: 7.4, ease: 'linear' },
              y: { duration: 7.4, ease: 'linear' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={currentScene.image}
              alt={currentScene.caption}
              loading="eager"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Heritage Charcoal Scrim for Readability */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#302C27]/85 via-[#302C27]/30 to-[#302C27]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#302C27]/60 via-[#302C27]/15 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-8 pt-24 pb-16 sm:pt-36 sm:pb-28 lg:pb-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-3 sm:mb-5"
          >
            <span className="w-8 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#C0A16B] font-medium">
              Lucknow, India · Gomti Nagar
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-normal text-[#FFFFFF] text-[clamp(2.35rem,5.4vw,5.25rem)] leading-[1.03] tracking-[-0.015em]"
          >
            Where Royalty Meets{' '}
            <em className="italic font-normal text-[#F5F1E9]">Timeless Elegance.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-6 text-[15px] sm:text-lg text-[#F5F1E9]/92 leading-[1.65] sm:leading-[1.75] max-w-2xl"
          >
            Along the tranquil banks of the Gomti River, Awadhi architectural grace meets serene
            gardens, 98 guest rooms, 10 suites, and the revered culinary heritage of Oudhyana.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-5"
          >
            <button
              type="button"
              onClick={onExploreClick}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-[#cfb37f] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              Explore the Hotel
            </button>
            <button
              type="button"
              onClick={onBookStayClick}
              className="px-6 py-3.5 sm:px-8 sm:py-4 bg-transparent border border-[#FFFFFF]/75 text-[#FFFFFF] rounded-[2px] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C0A16B] hover:text-[#C0A16B] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              Book Your Stay
            </button>
          </motion.div>
        </div>

        {/* Open Editorial Scene Switcher */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-7 sm:mt-14 pt-4 sm:pt-5 border-t border-[#FFFFFF]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-5"
        >
          <div
            className="flex flex-wrap items-center gap-4 sm:gap-7"
            role="tablist"
            aria-label="Hero scenes"
          >
            {HERO_SCENES.map((scene, idx) => {
              const active = idx === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`group relative pb-1.5 text-left transition-colors cursor-pointer ${
                    active ? 'text-[#FFFFFF]' : 'text-[#E7DFD2]/65 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="text-[11px] tracking-[0.16em] uppercase tabular-nums">
                    <span className="text-[#C0A16B] mr-1.5">0{idx + 1}</span>
                    {scene.label.split(' ')[0]}
                  </span>
                  <span
                    className={`block absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#FFFFFF]/20 transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                    }`}
                  />
                  {active && (
                    <motion.span
                      key={`progress-${currentScene.id}-${isPlaying ? 'play' : 'pause'}`}
                      initial={{ scaleX: isPlaying && !prefersReducedMotion ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isPlaying && !prefersReducedMotion ? 6.2 : 0.25,
                        ease: 'linear',
                      }}
                      className="block absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C0A16B] origin-left"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden sm:inline text-xs text-[#F5F1E9]/80 italic font-serif mr-1">
              {currentScene.caption}
            </span>
            <button
              type="button"
              onClick={handlePrevScene}
              aria-label="Previous showcase scene"
              className="w-8 h-8 rounded-full border border-[#FFFFFF]/30 flex items-center justify-center text-[#FFFFFF] hover:border-[#C0A16B] hover:text-[#C0A16B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause background showcase' : 'Play background showcase'}
              className="w-9 h-9 rounded-full border border-[#C0A16B]/70 flex items-center justify-center text-[#FFFFFF] hover:border-[#C0A16B] hover:bg-[#C0A16B] hover:text-[#302C27] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNextScene}
              aria-label="Next showcase scene"
              className="w-8 h-8 rounded-full border border-[#FFFFFF]/30 flex items-center justify-center text-[#FFFFFF] hover:border-[#C0A16B] hover:text-[#C0A16B] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExploreClick}
              aria-label="Scroll to hotel introduction"
              className="hidden lg:inline-flex items-center gap-1.5 pl-3 ml-1 border-l border-[#FFFFFF]/25 text-[11px] tracking-[0.2em] uppercase text-[#C0A16B] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <span>Discover</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Champagne-Gold Scroll Indicator (fades out cleanly on scroll) */}
      <motion.div
        style={{ opacity: indicatorOpacity, y: indicatorY }}
        aria-hidden={isIndicatorHidden}
        className={`hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-14 z-20 ${
          isIndicatorHidden ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <motion.button
          type="button"
          onClick={onExploreClick}
          tabIndex={isIndicatorHidden ? -1 : 0}
          aria-label="Scroll down to discover the hotel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="group flex flex-col items-center gap-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A16B] px-3 py-1 cursor-pointer"
        >
          <span className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[#C0A16B]/90 group-hover:text-[#F5F1E9] transition-colors duration-300 whitespace-nowrap">
            Scroll
          </span>
          <span className="relative w-[1px] h-7 sm:h-8 bg-[#FFFFFF]/25 overflow-hidden" aria-hidden="true">
            {prefersReducedMotion ? (
              <span className="absolute inset-x-0 top-0 h-1/2 bg-[#C0A16B]" />
            ) : (
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#C0A16B] to-[#C0A16B]"
                animate={{ y: ['-100%', '220%'] }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: [0.4, 0, 0.2, 1],
                  repeatDelay: 0.25,
                }}
              />
            )}
          </span>
          <span
            className="w-1.5 h-1.5 border-r border-b border-[#C0A16B] rotate-45 -mt-1.5 group-hover:translate-y-0.5 transition-transform duration-300"
            aria-hidden="true"
          />
        </motion.button>
      </motion.div>
    </section>
  );
}
