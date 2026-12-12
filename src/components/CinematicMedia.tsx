import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export type KenBurnsDirection =
  | 'zoom-in'
  | 'zoom-out'
  | 'pan-right'
  | 'pan-left'
  | 'drift-up'
  | 'auto';

interface CinematicMediaProps {
  sources: string[];
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  intervalMs?: number;
  transitionDurationSec?: number;
  kenBurns?: 'gentle' | 'cinematic' | 'none';
  direction?: KenBurnsDirection;
  showControls?: boolean;
  hoverZoom?: boolean;
  loading?: 'lazy' | 'eager';
}

const DIRECTION_CYCLE: Exclude<KenBurnsDirection, 'auto'>[] = [
  'zoom-in',
  'pan-right',
  'zoom-out',
  'pan-left',
  'drift-up',
];

function getMotionTrajectory(
  dir: Exclude<KenBurnsDirection, 'auto'>,
  intensity: 'gentle' | 'cinematic'
) {
  const highScale = intensity === 'cinematic' ? 1.1 : 1.06;
  const lowScale = intensity === 'cinematic' ? 1.03 : 1.015;
  const shift = intensity === 'cinematic' ? '2.2%' : '1.4%';
  const negShift = intensity === 'cinematic' ? '-2.2%' : '-1.4%';

  switch (dir) {
    case 'pan-right':
      return {
        initial: { scale: highScale, x: negShift, y: '0%' },
        animate: { scale: highScale, x: shift, y: '0%' },
      };
    case 'pan-left':
      return {
        initial: { scale: highScale, x: shift, y: '0%' },
        animate: { scale: highScale, x: negShift, y: '0%' },
      };
    case 'zoom-out':
      return {
        initial: { scale: highScale, x: '0%', y: '0%' },
        animate: { scale: lowScale, x: '0%', y: '0%' },
      };
    case 'drift-up':
      return {
        initial: { scale: highScale, x: '0%', y: shift },
        animate: { scale: highScale, x: '0%', y: negShift },
      };
    case 'zoom-in':
    default:
      return {
        initial: { scale: 1.0, x: '0%', y: '0%' },
        animate: { scale: highScale, x: '0%', y: '0%' },
      };
  }
}

export function CinematicMedia({
  sources,
  alt,
  title,
  className = '',
  imgClassName = 'object-cover object-center',
  intervalMs = 5600,
  transitionDurationSec = 1.6,
  kenBurns = 'gentle',
  direction = 'auto',
  showControls = false,
  hoverZoom = true,
  loading = 'lazy',
}: CinematicMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: '120px' });
  const prefersReducedMotion = useReducedMotion();

  const validSources = sources.filter(Boolean);
  const hasMultiple = validSources.length > 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    setActiveIndex(0);
  }, [sources.join('|')]);

  // Preload subsequent images when near viewport so transitions never flash or pop
  useEffect(() => {
    if (!hasMultiple || !isInView) return;
    validSources.forEach((src) => {
      const img = new window.Image();
      img.referrerPolicy = 'no-referrer';
      img.src = src;
    });
  }, [hasMultiple, isInView, sources.join('|')]);

  useEffect(() => {
    if (!hasMultiple || !isPlaying || !isInView || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % validSources.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isPlaying, isInView, prefersReducedMotion, validSources.length, intervalMs]);

  const currentSrc = validSources[activeIndex] || validSources[0] || '';
  const resolvedDirection =
    direction === 'auto' ? DIRECTION_CYCLE[activeIndex % DIRECTION_CYCLE.length] : direction;

  const trajectory = getMotionTrajectory(
    resolvedDirection,
    kenBurns === 'none' ? 'gentle' : kenBurns
  );

  const shouldAnimateMotion =
    kenBurns !== 'none' && !prefersReducedMotion && isInView && (isPlaying || !hasMultiple);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#2C2722] ${className}`}
    >
      <div
        className={`w-full h-full ${
          hoverZoom ? 'transition-transform duration-700 ease-out group-hover:scale-[1.035]' : ''
        }`}
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={`${currentSrc}-${activeIndex}`}
            initial={{
              opacity: hasMultiple ? 0 : 1,
              zIndex: 2,
              scale: shouldAnimateMotion ? trajectory.initial.scale : 1,
              x: shouldAnimateMotion ? trajectory.initial.x : '0%',
              y: shouldAnimateMotion ? trajectory.initial.y : '0%',
            }}
            animate={{
              opacity: 1,
              zIndex: 2,
              scale: shouldAnimateMotion ? trajectory.animate.scale : 1,
              x: shouldAnimateMotion ? trajectory.animate.x : '0%',
              y: shouldAnimateMotion ? trajectory.animate.y : '0%',
            }}
            exit={{
              opacity: 1,
              zIndex: 1,
              transition: { duration: transitionDurationSec, ease: 'linear' },
            }}
            transition={{
              opacity: { duration: transitionDurationSec, ease: 'easeInOut' },
              scale: { duration: intervalMs / 1000 + 2.6, ease: 'linear' },
              x: { duration: intervalMs / 1000 + 2.6, ease: 'linear' },
              y: { duration: intervalMs / 1000 + 2.6, ease: 'linear' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <ImageWithFallback
              src={currentSrc}
              alt={alt}
              title={title}
              loading={loading}
              className={`w-full h-full ${imgClassName}`}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimalist Architectural Reel Progress & Controls */}
      {showControls && hasMultiple && (
        <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between gap-3 pointer-events-auto">
          <div className="flex items-center gap-1.5 flex-1 max-w-[140px]">
            {validSources.map((_, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  aria-label={`View angle ${idx + 1} of ${validSources.length}`}
                  className="relative flex-1 h-[2px] bg-[#FFFFFF]/35 overflow-hidden cursor-pointer py-1 -my-1 bg-clip-content"
                >
                  <span
                    className={`block h-full bg-[#C0A16B] transition-all duration-300 ${
                      isCurrent ? 'w-full opacity-100' : idx < activeIndex ? 'w-full opacity-55' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying((prev) => !prev);
            }}
            aria-label={isPlaying ? 'Pause showcase reel' : 'Play showcase reel'}
            className="w-7 h-7 rounded-full bg-[#302C27]/70 backdrop-blur-xs border border-[#C0A16B]/60 flex items-center justify-center text-[#F5F1E9] hover:bg-[#C0A16B] hover:text-[#302C27] transition-colors cursor-pointer shrink-0"
          >
            {isPlaying ? (
              <Pause className="w-3 h-3" aria-hidden="true" />
            ) : (
              <Play className="w-3 h-3 ml-0.5" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
