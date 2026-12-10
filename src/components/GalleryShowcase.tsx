import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { GALLERY_DATA, GalleryItem } from '../data/hotelData';
import { ImageWithFallback } from './ImageWithFallback';
import { CinematicMedia } from './CinematicMedia';

const CATEGORIES = ['All', 'Architecture', 'Rooms', 'Dining', 'Gardens', 'Wellness'] as const;

interface GalleryShowcaseProps {
  compact?: boolean;
  theme?: 'dark' | 'light';
}

export function GalleryShowcase({ compact = false, theme = 'dark' }: GalleryShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(false);
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);

  const isDark = theme === 'dark';

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const marqueeRepeatCount =
    filteredItems.length > 0 && filteredItems.length < 6
      ? Math.ceil(6 / filteredItems.length)
      : 1;

  const marqueeBaseItems = Array.from({ length: marqueeRepeatCount }, (_, repeatIdx) =>
    filteredItems.map((item, itemIdx) => ({
      item,
      originalIndex: itemIdx,
      keySuffix: `${repeatIdx}-${item.id}`,
    }))
  ).flat();

  const marqueeDurationSeconds = Math.max(28, marqueeBaseItems.length * 7);
  const shouldPauseMarquee = isMarqueePaused || lightboxIndex !== null;

  useEffect(() => {
    if (lightboxIndex === null) {
      setIsSlideshowPlaying(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null || !isSlideshowPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
    }, 4800);
    return () => window.clearInterval(timer);
  }, [lightboxIndex, isSlideshowPlaying, prefersReducedMotion, filteredItems.length]);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      {/* Minimalist Architectural Filter Tabs */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-10 border-b pb-3 ${
          isDark ? 'border-[#DED7CA]/20' : 'border-[#DED7CA]'
        }`}
      >
        <div
          role="tablist"
          aria-label="Filter gallery photography by category"
          className="flex flex-wrap items-center gap-4 sm:gap-6"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative pb-3 -mb-[13px] text-[11px] tracking-[0.18em] uppercase font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  active
                    ? isDark
                      ? 'text-[#F5F1E9] border-b-2 border-[#C0A16B]'
                      : 'text-[#302C27] border-b-2 border-[#C0A16B]'
                    : isDark
                    ? 'text-[#E7DFD2]/60 hover:text-[#F5F1E9]'
                    : 'text-[#777168] hover:text-[#302C27]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {compact && !prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsMarqueePaused((prev) => !prev)}
            aria-label={isMarqueePaused ? 'Resume horizontal gallery slide' : 'Pause horizontal gallery slide'}
            className={`inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer shrink-0 ${
              isDark
                ? 'text-[#C0A16B] hover:text-[#F5F1E9]'
                : 'text-[#765B45] hover:text-[#302C27]'
            }`}
          >
            {isMarqueePaused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Play Stream</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span>Pause Stream</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Compact Home Mode: Slow Left-to-Right Horizontal Sliding Showcase */}
      {compact ? (
        prefersReducedMotion ? (
          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-2 snap-x snap-mandatory">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="group relative overflow-hidden bg-[#26221E] border border-[#C0A16B]/20 w-[78vw] sm:w-[360px] lg:w-[420px] shrink-0 snap-start"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(idx);
                    setIsSlideshowPlaying(true);
                  }}
                  aria-label={`Open full view of ${item.title}`}
                  className="relative w-full aspect-[16/11] overflow-hidden text-left cursor-pointer block"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    title={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#302C27]/85 via-[#302C27]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#C0A16B]">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#FFFFFF] mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      className="w-9 h-9 rounded-full border border-[#C0A16B]/60 flex items-center justify-center text-[#FFFFFF] shrink-0 opacity-85 group-hover:bg-[#C0A16B] group-hover:text-[#302C27] transition-all duration-200"
                      aria-hidden="true"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative overflow-hidden group/marquee">
            {/* Soft horizontal edge fades */}
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-16 z-10 bg-gradient-to-r ${
                isDark ? 'from-[#302C27]' : 'from-[#F5F1E9]'
              } to-transparent`}
              aria-hidden="true"
            />
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-16 z-10 bg-gradient-to-l ${
                isDark ? 'from-[#302C27]' : 'from-[#F5F1E9]'
              } to-transparent`}
              aria-hidden="true"
            />

            <div
              key={activeCategory}
              style={{
                animationDuration: `${marqueeDurationSeconds}s`,
                animationPlayState: shouldPauseMarquee ? 'paused' : 'running',
              }}
              className="flex w-max animate-gallery-ltr will-change-transform group-hover/marquee:[animation-play-state:paused]"
            >
              {[0, 1].map((cloneGroupIndex) => (
                <div
                  key={cloneGroupIndex}
                  aria-hidden={cloneGroupIndex === 1}
                  className="flex gap-4 sm:gap-6 pr-4 sm:pr-6 shrink-0"
                >
                  {marqueeBaseItems.map(({ item, originalIndex, keySuffix }) => (
                    <div
                      key={`${cloneGroupIndex}-${keySuffix}`}
                      className="group relative overflow-hidden bg-[#26221E] border border-[#C0A16B]/20 w-[76vw] sm:w-[360px] lg:w-[420px] shrink-0"
                    >
                      <button
                        type="button"
                        tabIndex={cloneGroupIndex === 1 ? -1 : 0}
                        onClick={() => {
                          setLightboxIndex(originalIndex);
                          setIsSlideshowPlaying(true);
                        }}
                        aria-label={`Open full view of ${item.title}`}
                        className="relative w-full aspect-[16/11] overflow-hidden text-left cursor-pointer block"
                      >
                        <ImageWithFallback
                          src={item.image}
                          alt={item.title}
                          title={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#302C27]/85 via-[#302C27]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-3 sm:gap-4">
                          <div>
                            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C0A16B]">
                              {item.category}
                            </p>
                            <h3 className="font-serif text-lg sm:text-2xl text-[#FFFFFF] mt-0.5 sm:mt-1 leading-snug">
                              {item.title}
                            </h3>
                          </div>
                          <span
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C0A16B]/60 flex items-center justify-center text-[#FFFFFF] shrink-0 opacity-85 group-hover:bg-[#C0A16B] group-hover:text-[#302C27] transition-all duration-200"
                            aria-hidden="true"
                          >
                            <Expand className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )
      ) : (
        /* Full Archive Photography Grid (Gallery Page) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden bg-[#26221E] border border-[#C0A16B]/20"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(idx);
                  setIsSlideshowPlaying(true);
                }}
                aria-label={`Open full view of ${item.title}`}
                className="relative w-full aspect-[16/11] overflow-hidden text-left cursor-pointer block"
              >
                <CinematicMedia
                  sources={[item.image]}
                  alt={item.title}
                  title={item.title}
                  kenBurns="gentle"
                  intervalMs={7000 + (idx % 5) * 600}
                  className="w-full h-full"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#302C27]/85 via-[#302C27]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#C0A16B]">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#FFFFFF] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#E7DFD2]/85 mt-1 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                  <span
                    className="w-9 h-9 rounded-full border border-[#C0A16B]/60 flex items-center justify-center text-[#FFFFFF] shrink-0 opacity-85 group-hover:bg-[#C0A16B] group-hover:text-[#302C27] transition-all duration-200"
                    aria-hidden="true"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full-Screen Image Viewer Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 bg-[#302C27]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative w-full max-w-5xl bg-[#26221E] border border-[#C0A16B]/35 p-4 sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#DED7CA]/15">
                <div>
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#C0A16B] tabular-nums">
                    {activeLightboxItem.category} · {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F1E9] mt-0.5">
                    {activeLightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C0A16B]/50 text-[#F5F1E9] hover:bg-[#C0A16B] hover:text-[#302C27] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] bg-[#1F1C18] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLightboxItem.id}
                    initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.04 }}
                    animate={{
                      opacity: 1,
                      scale: isSlideshowPlaying && !prefersReducedMotion ? 1.07 : 1,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                      scale: { duration: 5.2, ease: 'linear' },
                    }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={activeLightboxItem.image}
                      alt={activeLightboxItem.title}
                      title={activeLightboxItem.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {isSlideshowPlaying && !prefersReducedMotion && (
                  <motion.div
                    key={`slide-bar-${activeLightboxItem.id}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.8, ease: 'linear' }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C0A16B] origin-left z-10"
                  />
                )}
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#E7DFD2]/85">{activeLightboxItem.caption}</p>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsSlideshowPlaying((prev) => !prev)}
                    aria-label={isSlideshowPlaying ? 'Pause gallery reel' : 'Play gallery reel'}
                    className="h-10 px-4 rounded-full flex items-center gap-2 border border-[#C0A16B]/55 text-[#F5F1E9] hover:bg-[#C0A16B] hover:text-[#302C27] text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  >
                    {isSlideshowPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play Reel</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C0A16B]/50 text-[#F5F1E9] hover:bg-[#C0A16B] hover:text-[#302C27] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next photograph"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C0A16B]/50 text-[#F5F1E9] hover:bg-[#C0A16B] hover:text-[#302C27] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
