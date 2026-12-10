import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RoomCard } from '../components/RoomCard';
import { CinematicMedia } from '../components/CinematicMedia';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { ROOMS_DATA, RoomCategory } from '../data/roomsData';

interface RoomsProps {
  onOpenBooking: () => void;
}

export function Rooms({ onOpenBooking }: RoomsProps) {
  const [filter, setFilter] = useState<'All' | 'Rooms' | 'Suites'>('All');
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);

  const filteredRooms = ROOMS_DATA.filter((room) => {
    if (filter === 'Rooms') return room.id.includes('room');
    if (filter === 'Suites') return room.id.includes('suite');
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <PageHeader
        eyebrow="Accommodations · 98 Rooms & 10 Suites"
        title="Rooms & Suites"
        subtitle="Crafted with carved walnut joinery, fine art finishes, and sunlit aspects overlooking our manicured gardens and outdoor swimming pool."
        image={HOTEL_IMAGES.suite}
        imageAlt="Executive Suite interior at Taj Mahal, Lucknow"
      />

      <section className="bg-[#F5F1E9] py-8 sm:py-20 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 mb-6 sm:pb-6 sm:mb-10 border-b border-[#DED7CA]">
            <div className="flex items-center gap-2" role="tablist" aria-label="Filter room categories">
              {(['All', 'Rooms', 'Suites'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-[2px] text-xs tracking-[0.15em] uppercase font-medium transition-colors cursor-pointer ${
                    filter === tab
                      ? 'bg-[#C0A16B] text-[#302C27] font-semibold'
                      : 'text-[#765B45] hover:text-[#302C27] hover:bg-[#E7DFD2]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#765B45] tabular-nums">
              Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {filteredRooms.map((room, idx) => (
              <RoomCard
                key={room.id}
                room={room}
                index={idx}
                onSelectRoom={(r) => setSelectedRoom(r)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Suite & Room Detail Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedRoom.name}
            className="fixed inset-0 z-50 bg-[#302C27]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5F1E9] text-[#302C27] border border-[#DED7CA] shadow-2xl max-w-3xl w-full overflow-hidden my-auto"
            >
              <div className="aspect-[16/9] bg-[#E7DFD2] relative">
                <CinematicMedia
                  sources={selectedRoom.gallery}
                  alt={selectedRoom.name}
                  title={selectedRoom.name}
                  kenBurns="cinematic"
                  intervalMs={5200}
                  showControls
                  hoverZoom={false}
                  className="w-full h-full"
                  imgClassName={`object-cover ${selectedRoom.focalClass}`}
                />
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  aria-label="Close suite details"
                  className="absolute top-4 right-4 w-10 h-10 bg-[#FFFFFF]/95 text-[#302C27] flex items-center justify-center border border-[#DED7CA] hover:border-[#C0A16B] hover:text-[#765B45] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs tracking-[0.18em] uppercase text-[#765B45] tabular-nums">
                  {selectedRoom.viewOrTier} · {selectedRoom.size} · {selectedRoom.bedding}
                </p>
                <h2 className="font-serif text-3xl text-[#302C27] mt-1">{selectedRoom.name}</h2>
                <p className="mt-3 text-sm sm:text-base text-[#777168] leading-[1.75]">
                  {selectedRoom.description}
                </p>

                <div className="mt-6 pt-6 border-t border-[#DED7CA]">
                  <h3 className="text-xs tracking-[0.18em] uppercase text-[#302C27] font-semibold font-sans mb-3">
                    Verified In-Room Amenities
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#302C27]">
                    {selectedRoom.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#DED7CA]">
                  <span className="text-xs text-[#777168]">
                    Rates &amp; availability confirmed via official Taj Hotels portal
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRoom(null);
                      onOpenBooking();
                    }}
                    className="px-6 py-3 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-xs tracking-[0.15em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Check Availability
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
