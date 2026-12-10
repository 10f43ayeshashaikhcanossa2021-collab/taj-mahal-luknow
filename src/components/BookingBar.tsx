import { FormEvent, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, ExternalLink, Tag, Users, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface BookingBarProps {
  variant?: 'inline' | 'modal';
  onClose?: () => void;
  onOpenConcierge?: () => void;
}

function formatDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingBar({ variant = 'inline', onClose, onOpenConcierge }: BookingBarProps) {
  const todayStr = useMemo(() => formatDateInput(new Date()), []);
  const defaultCheckIn = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return formatDateInput(d);
  }, []);
  const defaultCheckOut = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return formatDateInput(d);
  }, []);

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [summaryReady, setSummaryReady] = useState(false);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      setSummaryReady(false);
      return;
    }

    if (checkIn < todayStr) {
      setError('Check-in date cannot be in the past.');
      setSummaryReady(false);
      return;
    }

    if (nights <= 0) {
      setError('Check-out date must be at least one night after check-in.');
      setSummaryReady(false);
      return;
    }

    if (rooms > guests) {
      setError('Number of rooms cannot exceed total number of guests.');
      setSummaryReady(false);
      return;
    }

    setSummaryReady(true);
  };

  const buildOfficialUrl = () => {
    const params = new URLSearchParams({
      from: checkIn,
      to: checkOut,
      rooms: String(rooms),
      guests: String(guests),
    });
    if (promoCode.trim()) {
      params.set('promo', promoCode.trim().toUpperCase());
    }
    return `${HOTEL_INFO.officialBookingUrl}&${params.toString()}`;
  };

  return (
    <div
      className={
        variant === 'modal'
          ? 'bg-[#F5F1E9] text-[#302C27] p-4 sm:p-10 w-full max-w-4xl border border-[#DED7CA] shadow-2xl relative'
          : 'bg-[#FFFFFF] border border-[#DED7CA] shadow-[0_18px_48px_-20px_rgba(48,44,39,0.14)] p-4 sm:p-8 lg:px-10'
      }
    >
      {variant === 'modal' && onClose && (
        <div className="flex items-start justify-between gap-4 pb-4 mb-4 sm:pb-6 sm:mb-6 border-b border-[#DED7CA]">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#765B45] font-medium">
              Official Taj Reservations
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#302C27] mt-1">
              Reserve Your Stay at Taj Mahal, Lucknow
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking panel"
            className="w-10 h-10 flex items-center justify-center text-[#765B45] hover:text-[#302C27] border border-[#DED7CA] hover:border-[#C0A16B] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5 sm:gap-5 items-end">
          {/* Check-in */}
          <div className="flex flex-col gap-1.5 border-b border-[#DED7CA] pb-1.5 focus-within:border-[#C0A16B] transition-colors">
            <label
              htmlFor={`checkin-${variant}`}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
              <span>Check-in</span>
            </label>
            <input
              id={`checkin-${variant}`}
              type="date"
              min={todayStr}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setSummaryReady(false);
                setError(null);
              }}
              className="w-full h-9 bg-transparent text-sm text-[#302C27] tabular-nums focus:outline-none"
            />
          </div>

          {/* Check-out */}
          <div className="flex flex-col gap-1.5 border-b border-[#DED7CA] pb-1.5 focus-within:border-[#C0A16B] transition-colors">
            <label
              htmlFor={`checkout-${variant}`}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
              <span>Check-out</span>
            </label>
            <input
              id={`checkout-${variant}`}
              type="date"
              min={checkIn || todayStr}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setSummaryReady(false);
                setError(null);
              }}
              className="w-full h-9 bg-transparent text-sm text-[#302C27] tabular-nums focus:outline-none"
            />
          </div>

          {/* Guests */}
          <div className="flex flex-col gap-1.5 border-b border-[#DED7CA] pb-1.5 focus-within:border-[#C0A16B] transition-colors">
            <label
              htmlFor={`guests-${variant}`}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold"
            >
              <Users className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
              <span>Guests</span>
            </label>
            <select
              id={`guests-${variant}`}
              value={guests}
              onChange={(e) => {
                setGuests(Number(e.target.value));
                setSummaryReady(false);
                setError(null);
              }}
              className="w-full h-9 bg-transparent text-sm text-[#302C27] tabular-nums focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          {/* Rooms */}
          <div className="flex flex-col gap-1.5 border-b border-[#DED7CA] pb-1.5 focus-within:border-[#C0A16B] transition-colors">
            <label
              htmlFor={`rooms-${variant}`}
              className="text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold"
            >
              Rooms
            </label>
            <select
              id={`rooms-${variant}`}
              value={rooms}
              onChange={(e) => {
                setRooms(Number(e.target.value));
                setSummaryReady(false);
                setError(null);
              }}
              className="w-full h-9 bg-transparent text-sm text-[#302C27] tabular-nums focus:outline-none"
            >
              {[1, 2, 3, 4].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </div>

          {/* Promo Code */}
          <div className="flex flex-col gap-1.5 border-b border-[#DED7CA] pb-1.5 focus-within:border-[#C0A16B] transition-colors">
            <label
              htmlFor={`promo-${variant}`}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold"
            >
              <Tag className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
              <span>Promo Code</span>
            </label>
            <input
              id={`promo-${variant}`}
              type="text"
              placeholder="Optional"
              value={promoCode}
              onChange={(e) => {
                setPromoCode(e.target.value);
                setSummaryReady(false);
              }}
              className="w-full h-9 bg-transparent text-sm text-[#302C27] placeholder:text-[#777168] focus:outline-none"
            />
          </div>

          {/* Submit */}
          <div className="col-span-2 sm:col-span-1">
            <button
              type="submit"
              className="w-full h-11 sm:h-12 px-5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              Check Availability
            </button>
          </div>
        </div>

        <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 text-[11px] text-[#777168]">
          <span>
            Check-in from {HOTEL_INFO.checkInTime} · Check-out until {HOTEL_INFO.checkOutTime}
          </span>
          <span>Live rates and reservations are completed directly on TajHotels.com</span>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="mt-4 p-3.5 bg-[#E7DFD2] border border-[#765B45]/40 text-sm text-[#765B45]"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {summaryReady && !error && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 p-6 bg-[#302C27] text-[#F5F1E9] border border-[#C0A16B]/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#C0A16B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-serif text-xl text-[#F5F1E9]">
                    Your Stay Summary · {nights} {nights === 1 ? 'Night' : 'Nights'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#E7DFD2]/90 tabular-nums mt-0.5">
                    {checkIn} to {checkOut} · {guests} {guests === 1 ? 'Guest' : 'Guests'} ·{' '}
                    {rooms} {rooms === 1 ? 'Room' : 'Rooms'}
                    {promoCode.trim() ? ` · Code: ${promoCode.trim().toUpperCase()}` : ''}
                  </p>
                  <p className="text-xs text-[#E7DFD2]/75 mt-1">
                    Room availability and live rates are confirmed securely on the official Taj
                    Hotels portal.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildOfficialUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#cfb37f] transition-colors whitespace-nowrap"
                >
                  <span>Proceed to TajHotels.com</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {onOpenConcierge && (
                  <button
                    type="button"
                    onClick={onOpenConcierge}
                    className="inline-flex items-center px-4 py-3 border border-[#E7DFD2]/40 rounded-[2px] text-[#F5F1E9] text-[11px] tracking-[0.14em] uppercase hover:border-[#C0A16B] hover:text-[#C0A16B] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Concierge Assistance
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
