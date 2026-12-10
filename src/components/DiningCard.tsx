import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DiningVenue } from '../data/diningData';
import { CinematicMedia } from './CinematicMedia';

interface DiningCardProps {
  venue: DiningVenue;
  index: number;
}

const DINING_GOLD_FRAME_CUTOUT_SRC = '/assets/aistudio/dining_gold_frame_cutout.png';

export function DiningCard({ venue, index }: DiningCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col justify-between items-center text-center"
    >
      <div className="w-full">
        {/* Backgroundless Gold Heritage Frame with Smooth-Transitioning Photo Inside */}
        <Link
          to="/dining"
          aria-label={`Explore ${venue.name}`}
          className="block relative w-full focus-visible:outline-2 focus-visible:outline-[#C0A16B]"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -4, 0],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 6.4 + index * 0.55,
                    delay: index * 0.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            className="relative w-full aspect-[684/956] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 drop-shadow-[0_10px_18px_rgba(48,44,39,0.18)] sm:drop-shadow-[0_18px_28px_rgba(48,44,39,0.22)]"
          >
            {/* Layer 0: Smooth-crossfading dining photo recessed neatly behind the solid gold frame bars */}
            <div className="absolute left-[10.4%] right-[10.8%] top-[8.0%] bottom-[7.3%] z-0 overflow-hidden bg-[#2C2722]">
              <CinematicMedia
                sources={venue.gallery}
                alt={`${venue.name} at Taj Mahal, Lucknow`}
                title={venue.name}
                kenBurns="gentle"
                intervalMs={4800 + index * 500}
                transitionDurationSec={1.85}
                loading="eager"
                className="w-full h-full"
                imgClassName={`object-cover ${venue.focalClass}`}
              />
              <div
                className="absolute inset-0 shadow-[inset_0_4px_18px_rgba(24,18,10,0.45)] pointer-events-none"
                aria-hidden="true"
              />
              {/* Subtle glass sheen strictly inside the frame opening on hover */}
              <div
                className="absolute inset-0 pointer-events-none overflow-hidden"
                aria-hidden="true"
              >
                <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#FFF6E5]/25 to-transparent -skew-x-12 -translate-x-[180%] group-hover:translate-x-[260%] transition-transform duration-1000 ease-out" />
              </div>
            </div>

            {/* Layer 1: Transparent-background gold frame sitting naturally over the photo edges and medallions */}
            <img
              src={DINING_GOLD_FRAME_CUTOUT_SRC}
              alt=""
              aria-hidden="true"
              className="relative z-10 w-full h-full object-contain select-none pointer-events-none"
            />
          </motion.div>
        </Link>

        {/* Short Editorial Description Below the Frame */}
        <div className="pt-3 sm:pt-5 px-0.5 sm:px-2">
          <div
            className="w-6 sm:w-8 group-hover:w-12 sm:group-hover:w-14 h-[1px] bg-[#C0A16B] mx-auto mb-2 sm:mb-3 transition-all duration-500 ease-out"
            aria-hidden="true"
          />
          <p className="text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#765B45] font-medium truncate">
            {venue.cuisine}
          </p>
          <h3 className="font-serif text-[1.2rem] sm:text-[1.75rem] text-[#302C27] mt-1 sm:mt-1.5 leading-tight sm:leading-snug">
            {venue.name}
          </h3>
          <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-sm text-[#5A534B] leading-[1.5] sm:leading-[1.6] max-w-[30ch] mx-auto line-clamp-3 sm:line-clamp-none">
            {venue.shortDescription}
          </p>
        </div>
      </div>

      {/* Neat Footer Metadata & Action Link */}
      <div className="w-full max-w-[240px] mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#DED7CA] flex flex-col items-center gap-1 sm:gap-1.5 text-center">
        <span className="text-[9.5px] sm:text-[10.5px] tracking-[0.09em] sm:tracking-[0.14em] uppercase text-[#777168] tabular-nums leading-tight">
          {venue.serviceWindow}
        </span>
        <Link
          to="/dining"
          className="inline-flex items-center gap-1.5 sm:gap-2 py-1.5 -my-1 text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap"
        >
          <span>Discover {venue.name.split(' / ')[0]}</span>
          <ArrowRight
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C0A16B] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
