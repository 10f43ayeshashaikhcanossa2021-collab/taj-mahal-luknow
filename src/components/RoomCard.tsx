import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { RoomCategory } from '../data/roomsData';
import { CinematicMedia } from './CinematicMedia';

interface RoomCardProps {
  room: RoomCategory;
  index: number;
  onSelectRoom?: (room: RoomCategory) => void;
}

export function RoomCard({ room, index, onSelectRoom }: RoomCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#FFFFFF] border border-[#DED7CA] hover:border-[#C0A16B] shadow-[0_8px_28px_-18px_rgba(48,44,39,0.12)] transition-colors duration-300 flex flex-col justify-between overflow-hidden"
    >
      <div>
        <div className="aspect-[4/3] overflow-hidden bg-[#E7DFD2] relative">
          <CinematicMedia
            sources={room.gallery}
            alt={`${room.name} at Taj Mahal, Lucknow`}
            title={room.name}
            kenBurns="gentle"
            intervalMs={6000 + index * 450}
            className="w-full h-full"
            imgClassName={`object-cover ${room.focalClass}`}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#302C27]/75 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] text-[#FFFFFF] tracking-[0.16em] uppercase pointer-events-none">
            <span>{room.viewOrTier}</span>
            <span className="tabular-nums font-semibold text-[#C0A16B]">{room.size}</span>
          </div>
        </div>

        <div className="p-7 sm:p-8">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#765B45] mb-2">
            {room.bedding}
          </p>
          <h3 className="font-serif text-2xl sm:text-[1.85rem] text-[#302C27] leading-snug">
            {room.name}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] text-[#777168] leading-[1.75]">
            {room.summary}
          </p>

          <ul className="mt-6 pt-5 border-t border-[#DED7CA] space-y-2 text-xs sm:text-sm text-[#302C27]/85">
            {room.amenities.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="w-3 h-[1px] bg-[#C0A16B] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-7 sm:px-8 pb-7 pt-1 flex items-center justify-between gap-4">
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
