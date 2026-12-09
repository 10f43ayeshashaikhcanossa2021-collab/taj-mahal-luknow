import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DiningVenue } from '../data/diningData';
import { CinematicMedia } from './CinematicMedia';

interface DiningCardProps {
  venue: DiningVenue;
  index: number;
  featured?: boolean;
}

export function DiningCard({ venue, index, featured = false }: DiningCardProps) {
  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="group bg-[#FFFFFF] text-[#302C27] border border-[#DED7CA] shadow-[0_12px_36px_-20px_rgba(48,44,39,0.12)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
      >
        <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto min-h-[320px] lg:min-h-[440px] overflow-hidden relative bg-[#E7DFD2]">
          <CinematicMedia
            sources={venue.gallery}
            alt={`${venue.name} restaurant at Taj Mahal, Lucknow`}
            title={venue.name}
            kenBurns="cinematic"
            intervalMs={5600}
            showControls
            className="w-full h-full"
            imgClassName={`object-cover ${venue.focalClass}`}
          />
        </div>

        <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#765B45] font-medium">
              <span>Signature Restaurant</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{venue.serviceWindow}</span>
            </div>

            <h3 className="font-serif text-4xl sm:text-5xl text-[#302C27] mt-3">
              {venue.name}
            </h3>
            <p className="mt-2.5 font-serif italic text-lg text-[#765B45]">{venue.tagline}</p>
            <p className="mt-5 text-[15px] text-[#777168] leading-[1.75]">
              {venue.description}
            </p>

            <ul className="mt-6 pt-5 border-t border-[#DED7CA] space-y-2 text-xs sm:text-sm text-[#302C27]/85">
              {venue.signatureHighlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-3">
                  <span className="w-3 h-[1px] bg-[#C0A16B] shrink-0" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DED7CA]">
            <Link
              to="/dining"
              className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap"
            >
              <span>Explore Oudhyana</span>
              <ArrowRight
                className="w-4 h-4 text-[#C0A16B] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#FFFFFF] text-[#302C27] border border-[#DED7CA] hover:border-[#C0A16B] shadow-[0_8px_28px_-18px_rgba(48,44,39,0.1)] transition-colors flex flex-col justify-between overflow-hidden"
    >
      <div>
        <div className="aspect-[4/3] overflow-hidden relative bg-[#E7DFD2]">
          <CinematicMedia
            sources={venue.gallery}
            alt={`${venue.name} restaurant at Taj Mahal, Lucknow`}
            title={venue.name}
            kenBurns="gentle"
            intervalMs={6000 + index * 500}
            className="w-full h-full"
            imgClassName={`object-cover ${venue.focalClass}`}
          />
        </div>

        <div className="p-7 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#765B45] font-medium">
            <span>{venue.cuisine}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{venue.serviceWindow}</span>
          </div>

          <h3 className="font-serif text-3xl text-[#302C27] mt-2">{venue.name}</h3>
          <p className="mt-2 font-serif italic text-base text-[#765B45]">{venue.tagline}</p>
          <p className="mt-3 text-sm text-[#777168] leading-[1.75]">{venue.description}</p>
        </div>
      </div>

      <div className="px-7 sm:px-8 pb-7 pt-2">
        <Link
          to="/dining"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap"
        >
          <span>Discover {venue.name}</span>
          <ArrowRight
            className="w-4 h-4 text-[#C0A16B] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
