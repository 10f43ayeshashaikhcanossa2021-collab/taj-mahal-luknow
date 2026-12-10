import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenConcierge: () => void;
}

export function Footer({ onOpenBooking, onOpenConcierge }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#302C27] text-[#F5F1E9] border-t border-[#C0A16B]/25">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 pb-8 sm:pb-14 border-b border-[#DED7CA]/15">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-3.5 sm:space-y-5">
            <Link to="/" className="inline-block font-serif text-3xl text-[#F5F1E9]">
              Taj Mahal, Lucknow
            </Link>
            <p className="text-sm text-[#E7DFD2]/80 leading-[1.7] max-w-sm">
              A distinguished sanctuary in Vipin Khand, Gomti Nagar—celebrating Awadhi
              architectural heritage, refined hospitality, and tranquil riverside gardens.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#cfb37f] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Reserve a Stay
              </button>
              <a
                href={HOTEL_INFO.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#E7DFD2]/35 rounded-[2px] text-xs tracking-[0.12em] uppercase text-[#F5F1E9] hover:border-[#C0A16B] hover:text-[#C0A16B] transition-colors"
              >
                <span>TajHotels.com</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hotel Pages */}
          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-xs tracking-[0.18em] uppercase text-[#C0A16B] font-semibold font-sans">
              The Hotel
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-sm text-[#E7DFD2]/85">
              <li>
                <Link to="/" className="hover:text-[#C0A16B] transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-[#C0A16B] transition-colors">
                  Rooms &amp; Suites
                </Link>
              </li>
              <li>
                <Link to="/dining" className="hover:text-[#C0A16B] transition-colors">
                  Dining
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-[#C0A16B] transition-colors">
                  Experiences &amp; Wellness
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-[#C0A16B] transition-colors">
                  Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Overview Highlights & Policies */}
          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-xs tracking-[0.18em] uppercase text-[#C0A16B] font-semibold font-sans">
              Highlights
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-sm text-[#E7DFD2]/85">
              <li>
                <Link to="/gallery" className="hover:text-[#C0A16B] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <a href="/#location-section" className="hover:text-[#C0A16B] transition-colors">
                  Location &amp; Map
                </a>
              </li>
              <li>
                <a href="/#faq-section" className="hover:text-[#C0A16B] transition-colors">
                  Guest FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConcierge}
                  className="hover:text-[#C0A16B] transition-colors cursor-pointer text-left"
                >
                  Concierge Enquiry
                </button>
              </li>
              <li>
                <a
                  href="https://www.tajhotels.com/en-in/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C0A16B] transition-colors"
                >
                  Taj Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="col-span-2 lg:col-span-4 space-y-3 sm:space-y-4">
            <h3 className="text-xs tracking-[0.18em] uppercase text-[#C0A16B] font-semibold font-sans">
              Address &amp; Reservations
            </h3>
            <div className="space-y-2.5 sm:space-y-3 text-sm text-[#E7DFD2]/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{HOTEL_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C0A16B] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#C0A16B]"
                >
                  {HOTEL_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C0A16B] shrink-0" aria-hidden="true" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-[#C0A16B] break-all">
                  {HOTEL_INFO.email}
                </a>
              </p>
              <p className="text-xs text-[#E7DFD2]/65 pt-1">
                Check-in: {HOTEL_INFO.checkInTime} · Check-out: {HOTEL_INFO.checkOutTime}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Bar */}
        <div className="pt-5 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#E7DFD2]/65 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Taj Mahal, Lucknow · Indian Hotels Company Limited (IHCL).
            Official property information presented for reference.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/tajhotels/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C0A16B] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/TajHotels/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C0A16B] transition-colors"
            >
              Facebook
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#C0A16B] hover:text-[#F5F1E9] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
