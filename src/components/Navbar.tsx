import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const handleContactClick = () => {
    setMobileOpen(false);
    if (isHome) {
      document.getElementById('location-section')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#location-section');
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1.5 text-[11px] tracking-[0.14em] uppercase font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group ${
      isActive
        ? isTransparent
          ? 'text-[#C0A16B]'
          : 'text-[#765B45]'
        : isTransparent
        ? 'text-[#FFFFFF]/92 hover:text-[#FFFFFF]'
        : 'text-[#302C27] hover:text-[#765B45]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#302C27]/65 via-[#302C27]/25 to-transparent py-3.5 sm:py-5'
          : 'bg-[#F5F1E9]/96 backdrop-blur-md border-b border-[#DED7CA] py-2.5 sm:py-3.5 shadow-[0_6px_24px_-12px_rgba(48,44,39,0.12)]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className={`font-serif text-[22px] sm:text-[26px] tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
            isTransparent
              ? 'text-[#FFFFFF] hover:text-[#C0A16B]'
              : 'text-[#302C27] hover:text-[#765B45]'
          }`}
        >
          Taj Mahal, Lucknow
        </Link>

        {/* Zone 2: Clean single-line editorial navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            <span>Overview</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </NavLink>
          <NavLink to="/rooms" className={navLinkClass}>
            <span>Rooms &amp; Suites</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </NavLink>
          <NavLink to="/dining" className={navLinkClass}>
            <span>Dining</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </NavLink>
          <NavLink to="/experiences" className={navLinkClass}>
            <span>Experiences</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </NavLink>
          <NavLink to="/offers" className={navLinkClass}>
            <span>Offers</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </NavLink>
          <NavLink to="/gallery" className={navLinkClass}>
            <span>Gallery</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </NavLink>
          <button
            type="button"
            onClick={handleContactClick}
            className={`relative py-1.5 text-[11px] tracking-[0.14em] uppercase font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group cursor-pointer ${
              isTransparent
                ? 'text-[#FFFFFF]/92 hover:text-[#FFFFFF]'
                : 'text-[#302C27] hover:text-[#765B45]'
            }`}
          >
            <span>Contact</span>
            <span className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#C0A16B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </button>
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold whitespace-nowrap shrink-0 hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer ${
              isTransparent
                ? 'text-[#FFFFFF] hover:text-[#C0A16B]'
                : 'text-[#302C27] hover:text-[#765B45]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Subtle Champagne Gold scroll progress hairline */}
      {!isTransparent && (
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C0A16B] origin-left pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#F5F1E9] border-t border-[#DED7CA] px-4 sm:px-6 py-4 sm:py-6 max-h-[82vh] overflow-y-auto shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DED7CA]">
              {[
                { label: 'Overview', to: '/' },
                { label: 'Rooms & Suites', to: '/rooms' },
                { label: 'Dining', to: '/dining' },
                { label: 'Experiences', to: '/experiences' },
                { label: 'Offers', to: '/offers' },
                { label: 'Gallery', to: '/gallery' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-2.5 sm:py-3.5 text-lg font-serif tracking-wide transition-colors ${
                      isActive ? 'text-[#765B45] font-medium' : 'text-[#302C27]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={handleContactClick}
                className="py-2.5 sm:py-3.5 text-lg font-serif tracking-wide text-[#302C27] text-left cursor-pointer"
              >
                Contact
              </button>
            </nav>
            <div className="mt-4 sm:mt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
