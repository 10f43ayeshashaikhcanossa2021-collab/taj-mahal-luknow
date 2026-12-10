import { Suspense, lazy, useState } from 'react';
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

  const handleOpenConcierge = (topic = 'Room Reservation Assistance') => {
    setConciergeTopic(topic);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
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
