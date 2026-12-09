import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
  ColorScheme,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Car,
  ChevronDown,
  ExternalLink,
  Layers,
  LocateFixed,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Navigation,
  Plane,
  Plus,
} from 'lucide-react';
import { ATTRACTIONS_DATA, HOTEL_INFO } from '../data/hotelData';

interface LocationSectionProps {
  onOpenConcierge?: (topic?: string) => void;
}

interface ResolvedPlaceDetails {
  id: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

type AccordionKey = 'airport' | 'transport' | null;

const HOTEL_TEXT_QUERY =
  'Taj Mahal, Lucknow, Vipin Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010, India';

const DEFAULT_POSITION: google.maps.LatLngLiteral = {
  lat: HOTEL_INFO.coordinates.lat,
  lng: HOTEL_INFO.coordinates.lng,
};

const OSM_FALLBACK_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=80.9585%2C26.8425%2C80.9885%2C26.8605&layer=mapnik&marker=26.85159301613452%2C80.97357093690736';

function buildDirectionsUrl(
  position: google.maps.LatLngLiteral,
  placeId?: string
): string {
  const params = new URLSearchParams({
    api: '1',
    destination: `${position.lat},${position.lng}`,
  });
  if (placeId) {
    params.set('destination_place_id', placeId);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function isQuotaError(err: unknown): boolean {
  const text = String(err ?? '').toUpperCase();
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('429')
  );
}

interface GoogleMapCanvasProps {
  hotelPosition: google.maps.LatLngLiteral;
  directionsUrl: string;
  mapType: 'roadmap' | 'hybrid';
  onToggleMapType: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onPlaceResolved: (place: ResolvedPlaceDetails) => void;
  onFallbackRequired: () => void;
}

function GoogleMapCanvas({
  hotelPosition,
  directionsUrl,
  mapType,
  onToggleMapType,
  isFullscreen,
  onToggleFullscreen,
  onPlaceResolved,
  onFallbackRequired,
}: GoogleMapCanvasProps) {
  const apiStatus = useApiLoadingStatus();
  const map = useMap('taj-lucknow-map');
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [infoOpen, setInfoOpen] = useState(false);
  const [markerHovered, setMarkerHovered] = useState(false);
  const [currentZoom, setCurrentZoom] = useState(15);

  const onPlaceResolvedRef = useRef(onPlaceResolved);
  onPlaceResolvedRef.current = onPlaceResolved;

  const onFallbackRequiredRef = useRef(onFallbackRequired);
  onFallbackRequiredRef.current = onFallbackRequired;

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      onFallbackRequiredRef.current();
    }
  }, [apiStatus]);

  const placesStatusKey = placesLib ? 'ready' : 'pending';

  useEffect(() => {
    if (!placesLib || placesStatusKey !== 'ready') return;

    const requestKey = HOTEL_TEXT_QUERY;
    if (lastFetchedKeyRef.current === requestKey) return;
    if (inFlightRef.current?.key === requestKey) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: HOTEL_TEXT_QUERY,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          locationBias: DEFAULT_POSITION,
          maxResultCount: 1,
          language: 'en',
          region: 'IN',
        });

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        const match = places?.[0];
        if (match?.id && match.location) {
          onPlaceResolvedRef.current({
            id: match.id,
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            googleMapsURI: match.googleMapsURI ?? undefined,
          });
        }
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      }
    };

    const promise = runLookup();
    inFlightRef.current = { key: requestKey, promise };

    return () => {
      cancelled = true;
    };
  }, [placesLib, placesStatusKey]);

  const handleZoomIn = useCallback(() => {
    if (!map) return;
    const next = Math.min((map.getZoom() ?? currentZoom) + 1, 19);
    map.setZoom(next);
  }, [map, currentZoom]);

  const handleZoomOut = useCallback(() => {
    if (!map) return;
    const next = Math.max((map.getZoom() ?? currentZoom) - 1, 11);
    map.setZoom(next);
  }, [map, currentZoom]);

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(hotelPosition);
    map.setZoom(15);
    setInfoOpen(true);
  }, [map, hotelPosition]);

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        id="taj-lucknow-map"
        mapId="DEMO_MAP_ID"
        colorScheme={ColorScheme.LIGHT}
        mapTypeId={mapType}
        defaultCenter={DEFAULT_POSITION}
        defaultZoom={15}
        minZoom={11}
        maxZoom={19}
        gestureHandling="greedy"
        disableDefaultUI={true}
        clickableIcons={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
        onZoomChanged={(ev) => setCurrentZoom(Math.round(ev.detail.zoom))}
      >
        <AdvancedMarker
          ref={markerRef}
          position={hotelPosition}
          anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
          title={HOTEL_INFO.name}
          clickable={true}
          zIndex={1000}
          onClick={() => setInfoOpen((prev) => !prev)}
          onMouseEnter={() => setMarkerHovered(true)}
          onMouseLeave={() => setMarkerHovered(false)}
        >
          <div className="relative flex flex-col items-center select-none cursor-pointer group">
            <AnimatePresence>
              {(markerHovered || infoOpen) && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                  className="mb-1.5 px-3 py-1 bg-[#302C27] text-[#F5F1E9] border border-[#C0A16B]/70 shadow-lg whitespace-nowrap pointer-events-none"
                >
                  <span className="font-serif text-sm tracking-wide">{HOTEL_INFO.name}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.55, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-0 w-10 h-10 rounded-full bg-[#C0A16B]/40 pointer-events-none"
              />

              {/* Custom Champagne Gold Arch Marker */}
              <div className="relative transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 drop-shadow-[0_10px_18px_rgba(48,44,39,0.34)]">
                <svg
                  width="46"
                  height="56"
                  viewBox="0 0 46 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M23 2C11.954 2 3 10.954 3 22C3 35.8 20.1 51.3 22.1 53.1C22.61 53.56 23.39 53.56 23.9 53.1C25.9 51.3 43 35.8 43 22C43 10.954 34.046 2 23 2Z"
                    fill="#C0A16B"
                    stroke="#302C27"
                    strokeWidth="2"
                  />
                  <circle cx="23" cy="21" r="12.5" fill="#302C27" />
                  <path
                    d="M17.5 27V20.5C17.5 17.7 20.2 15.6 23 14.2C25.8 15.6 28.5 17.7 28.5 20.5V27H25.8V21.5C25.8 19.9 24.5 18.6 23 18.6C21.5 18.6 20.2 19.9 20.2 21.5V27H17.5Z"
                    fill="#C0A16B"
                  />
                  <circle cx="23" cy="23.5" r="1.4" fill="#F5F1E9" />
                </svg>
              </div>
            </div>
          </div>
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            pixelOffset={[0, -10]}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="max-w-[260px] p-1 font-sans text-[#302C27]">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                {HOTEL_INFO.district}
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#302C27] mt-0.5 leading-snug">
                {HOTEL_INFO.name}
              </h4>
              <p className="mt-1.5 text-xs text-[#777168] leading-relaxed">
                {HOTEL_INFO.address}
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-[#C0A16B] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#302C27] hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Directions</span>
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Top-Right Luxury Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <div className="flex flex-col bg-[#FFFFFF]/95 backdrop-blur-md border border-[#DED7CA] shadow-sm divide-y divide-[#DED7CA]">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            title="Zoom in"
            className="w-10 h-10 flex items-center justify-center text-[#302C27] hover:bg-[#F5F1E9] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            title="Zoom out"
            className="w-10 h-10 flex items-center justify-center text-[#302C27] hover:bg-[#F5F1E9] transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleRecenter}
          aria-label="Recenter map on Taj Mahal, Lucknow"
          title="Center on hotel"
          className="w-10 h-10 flex items-center justify-center bg-[#FFFFFF]/95 backdrop-blur-md border border-[#DED7CA] shadow-sm text-[#302C27] hover:bg-[#F5F1E9] transition-colors cursor-pointer"
        >
          <LocateFixed className="w-4 h-4 text-[#765B45]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onToggleMapType}
          aria-label={
            mapType === 'roadmap' ? 'Switch to satellite map view' : 'Switch to street map view'
          }
          title={mapType === 'roadmap' ? 'Satellite view' : 'Street map view'}
          className="w-10 h-10 flex items-center justify-center bg-[#FFFFFF]/95 backdrop-blur-md border border-[#DED7CA] shadow-sm text-[#302C27] hover:bg-[#F5F1E9] transition-colors cursor-pointer"
        >
          <Layers
            className={`w-4 h-4 ${mapType === 'hybrid' ? 'text-[#C0A16B]' : 'text-[#765B45]'}`}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen map' : 'Open fullscreen map'}
          title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen map'}
          className="w-10 h-10 flex items-center justify-center bg-[#302C27]/95 backdrop-blur-md border border-[#C0A16B]/60 shadow-sm text-[#F5F1E9] hover:bg-[#765B45] transition-colors cursor-pointer"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
          ) : (
            <Maximize2 className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Floating Hotel Location Card (Bottom-Left) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-4 left-4 right-16 sm:right-auto sm:w-[320px] z-10 bg-[#FFFFFF]/96 backdrop-blur-md border border-[#DED7CA] shadow-[0_14px_34px_-14px_rgba(48,44,39,0.22)] p-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium block">
              Gomti Nagar · Lucknow
            </span>
            <h3 className="font-serif text-xl text-[#302C27] mt-0.5 leading-tight">
              {HOTEL_INFO.name}
            </h3>
            <p className="text-xs text-[#777168] mt-1 leading-relaxed">
              Vipin Khand, Uttar Pradesh 226010
            </p>
          </div>
          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Show Taj Mahal Lucknow marker details"
            className="shrink-0 px-2.5 py-1.5 border border-[#DED7CA] text-[10px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:border-[#C0A16B] hover:text-[#765B45] transition-colors cursor-pointer"
          >
            {infoOpen ? 'Focused' : 'Details'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function LocationSection({ onOpenConcierge }: LocationSectionProps) {
  const rawApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const apiKey = typeof rawApiKey === 'string' ? rawApiKey.trim() : '';

  const [openAccordion, setOpenAccordion] = useState<AccordionKey>('airport');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlaceDetails | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [useOsmFallback, setUseOsmFallback] = useState(false);

  const mapShellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === mapShellRef.current);
    };
    const handleQuotaEvent = () => {
      setUseOsmFallback(true);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('gmp-quota-exceeded', handleQuotaEvent);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaEvent);
    };
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const el = mapShellRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in some embedded sandboxes; fail silently.
    }
  }, []);

  const hotelPosition = resolvedPlace?.location ?? DEFAULT_POSITION;
  const googleMapsOpenUrl = resolvedPlace?.googleMapsURI ?? HOTEL_INFO.googleMapsUrl;
  const directionsUrl = useMemo(
    () => buildDirectionsUrl(hotelPosition, resolvedPlace?.id),
    [hotelPosition, resolvedPlace?.id]
  );

  const canRenderGoogleMaps = Boolean(apiKey) && !useOsmFallback;

  const keyLandmarks = ATTRACTIONS_DATA.slice(0, 5);

  return (
    <section
      id="location-section"
      className="bg-[#F5F1E9] py-20 sm:py-28 px-5 sm:px-8 border-t border-[#DED7CA] overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Warm Ivory Editorial Location Information (~42%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#765B45] font-medium">
                Find Us
              </p>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl text-[#302C27] mt-4 leading-[1.08] font-normal"
            >
              A Destination of{' '}
              <em className="italic font-normal text-[#765B45]">Timeless Elegance</em>
            </motion.h2>

            <p className="mt-5 text-[15px] text-[#777168] leading-[1.8]">
              {HOTEL_INFO.locationSummary}
            </p>

            {/* Official Address & Travel Summary */}
            <div className="mt-7 bg-[#FFFFFF] border border-[#DED7CA] p-6 space-y-4 shadow-[0_8px_24px_-16px_rgba(48,44,39,0.08)]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
                    Official Hotel Address
                  </p>
                  <p className="font-serif text-xl text-[#302C27] mt-1">{HOTEL_INFO.name}</p>
                  <address className="not-italic text-sm text-[#777168] mt-1 leading-relaxed">
                    {HOTEL_INFO.address}
                  </address>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DED7CA] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#777168]">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#765B45]">
                    Airport Transfer
                  </span>
                  <span className="mt-0.5 block font-medium text-[#302C27]">
                    Approx. 30 minutes by car
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#8B927C] font-medium">
                    Adjacent Parkland
                  </span>
                  <span className="mt-0.5 block font-medium text-[#302C27]">
                    Ambedkar Memorial Park (0.1 km)
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Navigation CTAs */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] transition-colors text-center"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                href={googleMapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-transparent text-[#302C27] border border-[#302C27]/70 rounded-[2px] text-[11px] tracking-[0.18em] uppercase font-semibold hover:border-[#C0A16B] hover:text-[#765B45] transition-colors text-center"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Expandable Arrival Accordions */}
            <div className="mt-7 space-y-3">
              {/* Airport Transfers Accordion */}
              <div className="bg-[#FFFFFF] border border-[#DED7CA]">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'airport' ? null : 'airport'))
                  }
                  aria-expanded={openAccordion === 'airport'}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5F1E9]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-9 h-9 bg-[#F5F1E9] border border-[#DED7CA] flex items-center justify-center shrink-0">
                      <Plane className="w-4 h-4 text-[#765B45]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-serif text-lg text-[#302C27]">Airport</p>
                      <p className="text-xs text-[#777168]">
                        Chaudhary Charan Singh International Airport
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C0A16B] shrink-0 transition-transform duration-300 ${
                      openAccordion === 'airport' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {openAccordion === 'airport' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-[#DED7CA] space-y-3 text-sm text-[#777168] leading-relaxed">
                        <p>{HOTEL_INFO.airportTransfer.details}</p>
                        <p className="text-xs text-[#777168]/85">
                          Estimated journey time varies according to departure hour and local
                          traffic conditions.
                        </p>
                        {onOpenConcierge && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenConcierge(
                                'Airport Transfer — Chaudhary Charan Singh International Airport'
                              )
                            }
                            className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors cursor-pointer"
                          >
                            <span>Request Hotel Airport Transfer</span>
                            <span className="w-4 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Local Transport Accordion */}
              <div className="bg-[#FFFFFF] border border-[#DED7CA]">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'transport' ? null : 'transport'))
                  }
                  aria-expanded={openAccordion === 'transport'}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5F1E9]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-9 h-9 bg-[#F5F1E9] border border-[#DED7CA] flex items-center justify-center shrink-0">
                      <Car className="w-4 h-4 text-[#8B927C]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-serif text-lg text-[#302C27]">Local Transport</p>
                      <p className="text-xs text-[#777168]">
                        Public taxis &amp; concierge-arranged hotel cars
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C0A16B] shrink-0 transition-transform duration-300 ${
                      openAccordion === 'transport' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {openAccordion === 'transport' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-[#DED7CA] space-y-3 text-sm text-[#777168] leading-relaxed">
                        <p>{HOTEL_INFO.localTransport.details}</p>
                        {onOpenConcierge && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenConcierge('Hotel Car & Chauffeur Service Enquiry')
                            }
                            className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45] transition-colors cursor-pointer"
                          >
                            <span>Arrange Concierge Car Service</span>
                            <span className="w-4 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Clean Light Interactive Map (~58%) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div
              ref={mapShellRef}
              className={`relative w-full border border-[#DED7CA] bg-[#E7DFD2]/50 shadow-[0_18px_48px_-22px_rgba(48,44,39,0.18)] overflow-hidden ${
                isFullscreen ? 'h-screen w-screen' : 'h-[460px] sm:h-[540px] lg:h-[620px]'
              }`}
            >
              {canRenderGoogleMaps ? (
                <APIProvider
                  apiKey={apiKey}
                  libraries={['marker', 'places']}
                  language="en"
                  region="IN"
                >
                  <GoogleMapCanvas
                    hotelPosition={hotelPosition}
                    directionsUrl={directionsUrl}
                    mapType={mapType}
                    onToggleMapType={() =>
                      setMapType((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))
                    }
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={handleToggleFullscreen}
                    onPlaceResolved={setResolvedPlace}
                    onFallbackRequired={() => setUseOsmFallback(true)}
                  />
                </APIProvider>
              ) : (
                <div className="relative w-full h-full">
                  <iframe
                    title="Interactive street map of Taj Mahal, Lucknow in Vipin Khand, Gomti Nagar"
                    src={OSM_FALLBACK_URL}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={handleToggleFullscreen}
                      aria-label={isFullscreen ? 'Exit fullscreen map' : 'Open fullscreen map'}
                      className="w-10 h-10 flex items-center justify-center bg-[#302C27]/95 border border-[#C0A16B]/60 shadow-sm text-[#F5F1E9] hover:bg-[#765B45] transition-colors cursor-pointer"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
                      ) : (
                        <Maximize2 className="w-4 h-4 text-[#C0A16B]" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[330px] z-10 bg-[#FFFFFF]/96 backdrop-blur-md border border-[#DED7CA] shadow-lg p-4">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-medium">
                      Vipin Khand · Gomti Nagar
                    </p>
                    <h3 className="font-serif text-xl text-[#302C27] mt-1">
                      {HOTEL_INFO.name}
                    </h3>
                    <p className="text-xs text-[#777168] mt-1 leading-relaxed">
                      {HOTEL_INFO.address}
                    </p>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#302C27] hover:text-[#765B45]"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#C0A16B]" aria-hidden="true" />
                      <span>Open Google Maps Directions</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Verified Neighbourhood Proximity Strip */}
            <div className="bg-[#FFFFFF] border border-[#DED7CA] px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DED7CA]">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
                  Verified Surroundings &amp; Distances
                </span>
                <span className="text-[11px] text-[#777168]">
                  Drag, zoom, or tap the gold hotel marker for details
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 pt-3.5">
                {keyLandmarks.map((item) => (
                  <div key={item.id} className="space-y-0.5">
                    <p className="text-xs font-medium text-[#302C27] leading-snug">{item.name}</p>
                    <p className="text-[11px] text-[#777168] tabular-nums">{item.distance}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
