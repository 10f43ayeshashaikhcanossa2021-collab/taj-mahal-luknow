import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { RoomCategory } from '../data/roomsData';
import { CinematicMedia } from './CinematicMedia';

interface RoomCardProps {
  room: RoomCategory;
  index: number;
  onSelectRoom?: (room: RoomCategory) => void;
  disableRevealAnimation?: boolean;
}

const ARCH_FRAME_CUTOUT_SRC = '/assets/aistudio/arch_frame_cutout.png';

export function RoomCard({
  room,
  index,
  onSelectRoom,
  disableRevealAnimation = false,
}: RoomCardProps) {
  return (
    <motion.article
      initial={disableRevealAnimation ? false : { opacity: 0, y: 22 }}
      whileInView={disableRevealAnimation ? undefined : { opacity: 1, y: 0 }}
      viewport={disableRevealAnimation ? undefined : { once: true, margin: '-60px' }}
      transition={
        disableRevealAnimation
          ? undefined
          : { duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }
      }
      className="group bg-transparent flex flex-col justify-between overflow-visible w-full"
    >
      <div>
        <div className="px-3 pt-2 pb-1 sm:px-5 sm:pt-3 flex justify-center">
          <div className="relative w-full max-w-[290px] sm:max-w-[320px] aspect-[673/1035] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 drop-shadow-[0_14px_26px_rgba(48,44,39,0.18)]">
            <div className="absolute inset-0 z-0 clip-mughal-arch overflow-hidden bg-[#2C2722]">
              <CinematicMedia
                sources={room.gallery}
                alt={`${room.name} at Taj Mahal, Lucknow`}
                title={room.name}
                kenBurns="gentle"
                intervalMs={6000 + (index % 4) * 450}
                transitionDurationSec={1.7}
                loading="eager"
                className="w-full h-full"
                imgClassName={`object-cover ${room.focalClass}`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#302C27]/80 via-[#302C27]/15 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-[7.5%] left-[13%] right-[13%] flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-[#FFFFFF] tracking-[0.14em] uppercase pointer-events-none">
                <span className="truncate">{room.viewOrTier}</span>
                <span className="tabular-nums font-semibold text-[#C0A16B] shrink-0">
                  {room.size}
                </span>
              </div>
            </div>

            <img
              src={ARCH_FRAME_CUTOUT_SRC}
              alt=""
              aria-hidden="true"
              className="relative z-10 w-full h-full object-contain select-none pointer-events-none"
            />
          </div>
        </div>

        <div className="px-3 sm:px-5 pt-4 sm:pt-5">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#765B45] mb-1.5 sm:mb-2">
            {room.bedding}
          </p>
          <h3 className="font-serif text-2xl sm:text-[1.85rem] text-[#302C27] leading-snug">
            {room.name}
          </h3>
          <p className="mt-2 sm:mt-3 text-sm sm:text-[15px] text-[#524B43] leading-[1.65] sm:leading-[1.75]">
            {room.summary}
          </p>

          <ul className="mt-4 pt-4 sm:mt-6 sm:pt-5 border-t border-[#302C27]/15 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#302C27]/85">
            {room.amenities.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="w-3 h-[1px] bg-[#C0A16B] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-3 sm:px-5 pb-2 pt-5 flex items-center justify-between gap-4">
        {onSelectRoom ? (
          <button
            type="button"
            onClick={() => onSelectRoom(room)}
            className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Explore Suite Details</span>
            <ArrowRight
              className="w-4 h-4 text-[#C0A16B] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        ) : (
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.18em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors whitespace-nowrap"
          >
            <span>Explore Suite</span>
            <ArrowRight
              className="w-4 h-4 text-[#C0A16B] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </motion.article>
  );
}
