import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';

const Rooms = lazy(() => import('./pages/Rooms').then((m) => ({ default: m.Rooms })));
const Dining = lazy(() => import('./pages/Dining').then((m) => ({ default: m.Dining })));
const Experiences = lazy(() =>
  import('./pages/Experiences').then((m) => ({ default: m.Experiences }))
);
const Offers = lazy(() => import('./pages/Offers').then((m) => ({ default: m.Offers })));
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);

function RouteFallback() {
  return (
    <div className="min-h-[60vh] bg-[#F5F1E9] flex items-center justify-center">
      <span className="font-serif text-xl tracking-wide text-[#765B45]">
        Taj Mahal, Lucknow
      </span>
    </div>
  );
}

function AppRoutes({
  onOpenBooking,
  onOpenConcierge,
}: {
  onOpenBooking: () => void;
  onOpenConcierge: (topic?: string) => void;
}) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route
          path="/"
          element={<Home onOpenBooking={onOpenBooking} onOpenConcierge={onOpenConcierge} />}
        />
        <Route path="/rooms" element={<Rooms onOpenBooking={onOpenBooking} />} />
        <Route path="/dining" element={<Dining onOpenConcierge={onOpenConcierge} />} />
        <Route path="/experiences" element={<Experiences onOpenConcierge={onOpenConcierge} />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [conciergeTopic, setConciergeTopic] = useState<string | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const handleOpenConcierge = (topic = 'Room Reservation Assistance') => {
    setConciergeTopic(topic);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <MainLayout
        bookingOpen={bookingOpen}
        onOpenBooking={() => setBookingOpen(true)}
        onCloseBooking={() => setBookingOpen(false)}
        conciergeTopic={conciergeTopic}
        onOpenConcierge={handleOpenConcierge}
        onCloseConcierge={() => setConciergeTopic(null)}
      >
        <AppRoutes
          onOpenBooking={() => setBookingOpen(true)}
          onOpenConcierge={handleOpenConcierge}
        />
      </MainLayout>
    </BrowserRouter>
  );
}
