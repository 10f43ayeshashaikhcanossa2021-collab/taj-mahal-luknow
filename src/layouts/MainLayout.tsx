import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BookingBar } from '../components/BookingBar';
import { ConciergeModal } from '../components/ConciergeModal';

interface MainLayoutProps {
  children: ReactNode;
  bookingOpen: boolean;
  onOpenBooking: () => void;
  onCloseBooking: () => void;
  conciergeTopic: string | null;
  onOpenConcierge: (topic?: string) => void;
  onCloseConcierge: () => void;
}

export function MainLayout({
  children,
  bookingOpen,
  onOpenBooking,
  onCloseBooking,
  conciergeTopic,
  onOpenConcierge,
  onCloseConcierge,
}: MainLayoutProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (bookingOpen) onCloseBooking();
        if (conciergeTopic !== null) onCloseConcierge();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [bookingOpen, onCloseBooking, conciergeTopic, onCloseConcierge]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#302C27] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#302C27] focus:text-[#F5F1E9]"
      >
        Skip to main content
      </a>

      <Navbar onOpenBooking={onOpenBooking} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer
        onOpenBooking={onOpenBooking}
        onOpenConcierge={() => onOpenConcierge('Room Reservation Assistance')}
      />

      {/* Global Booking Modal */}
      <AnimatePresence>
        {bookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Reserve Your Stay"
            className="fixed inset-0 z-50 bg-[#302C27]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={onCloseBooking}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl my-auto"
            >
              <BookingBar
                variant="modal"
                onClose={onCloseBooking}
                onOpenConcierge={() => {
                  onCloseBooking();
                  onOpenConcierge('Room Reservation Assistance');
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Concierge Enquiry Modal */}
      <AnimatePresence>
        {conciergeTopic !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Concierge Enquiry"
            className="fixed inset-0 z-50 bg-[#302C27]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={onCloseConcierge}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl my-auto"
            >
              <ConciergeModal defaultTopic={conciergeTopic} onClose={onCloseConcierge} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
