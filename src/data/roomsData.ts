import { HOTEL_IMAGES } from './hotelData';

export interface RoomCategory {
  id: string;
  name: string;
  viewOrTier: string;
  size: string;
  bedding: string;
  summary: string;
  description: string;
  amenities: string[];
  image: string;
  gallery: string[];
  focalClass: string;
}

export const ROOMS_DATA: RoomCategory[] = [
  {
    id: 'superior-room',
    name: 'Superior Room',
    viewOrTier: 'Garden View / Pool View · King or Twin',
    size: '291 sq. ft.',
    bedding: 'King or Twin Bedding',
    summary:
      'Peaceful sanctuaries dressed in warm wood finishes and soft ivory textiles, opening onto serene views of the landscaped gardens or outdoor pool.',
    description:
      'Designed for restorative calm in the heart of Gomti Nagar, Superior Rooms balance traditional Awadhi-inspired woodwork with thoughtful modern comforts, generous natural daylight, and dedicated work and lounge seating.',
    amenities: [
      'Garden or swimming pool views',
      'Complimentary high-speed Wi-Fi',
      '24-hour in-room dining service',
      'Curated tea & coffee maker',
      'Marble-appointed bath with forest essentials',
      'In-room electronic safe & work desk',
    ],
    image: HOTEL_IMAGES.superiorRoom,
    gallery: [
      HOTEL_IMAGES.superiorRoom,
      HOTEL_IMAGES.superiorGarden2,
      HOTEL_IMAGES.superiorPoolView,
    ],
    focalClass: 'object-center',
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    viewOrTier: 'Poolside & Courtyard Aspect',
    size: '291 sq. ft.',
    bedding: 'King or Twin Bedding',
    summary:
      'Custom-styled accommodations featuring fine art prints, carved wooden accents, and elevated views over the tranquil pool terrace and palms.',
    description:
      'Deluxe Rooms offer refined proportions with bespoke upholstery, tactile linen drapery, and sunlit window seating overlooking the hotel’s manicured grounds and sandstone pavilions.',
    amenities: [
      'Elevated views of the pool and gardens',
      'Fine art finishes & dark walnut joinery',
      'Complimentary high-speed Wi-Fi',
      'Plush bathrobe & signature bath amenities',
      'Daily housekeeping & evening turndown service',
      'Minibar & curated refreshment selection',
    ],
    image: HOTEL_IMAGES.deluxeRoom,
    gallery: [
      HOTEL_IMAGES.deluxeRoom,
      HOTEL_IMAGES.deluxeAngle2,
      HOTEL_IMAGES.deluxeAngle3,
    ],
    focalClass: 'object-center',
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    viewOrTier: 'Independent Living Area · Pool View',
    size: '463 sq. ft.',
    bedding: 'King Bed + Separate Living Room',
    summary:
      'Generously proportioned two-zone suites pairing a private bedroom with an independent living salon overlooking the swimming pool.',
    description:
      'Tailored for extended stays and discerning travellers, the Executive Suite separates restful sleeping quarters from an elegant parlour ideal for private meetings, intimate dining, or quiet reading.',
    amenities: [
      'Separate living area and bedroom',
      'Panoramic pool or garden vistas',
      'Walk-in wardrobe & dressing alcove',
      'Complimentary high-speed Wi-Fi',
      '24-hour in-room dining & butler assistance',
      'Deep soaking tub & separate rain shower',
    ],
    image: HOTEL_IMAGES.executiveSuite,
    gallery: [
      HOTEL_IMAGES.executiveSuite,
      HOTEL_IMAGES.executiveSuite2,
      HOTEL_IMAGES.executiveSuite3,
    ],
    focalClass: 'object-center',
  },
  {
    id: 'luxury-suite',
    name: 'Luxury & Premium Suite',
    viewOrTier: 'Multi-Room Sanctuary · Private Sit-Out',
    size: '624 sq. ft.',
    bedding: 'Master King Suite + Private Sit-Out',
    summary:
      'Our most distinguished residential suites featuring expansive multi-room layouts, heritage craftsmanship, and a private sit-out facing the gardens.',
    description:
      'Crafted as a regal home in Lucknow, the Luxury Suites celebrate Nawabi refinement with silk accents, bespoke furniture, spacious entertaining areas, and privileged views across the lush estate.',
    amenities: [
      'Private outdoor sit-out overlooking gardens or pool',
      'Expansive living and dining salon',
      'Signature Taj hospitality & concierge care',
      'Complimentary high-speed Wi-Fi',
      'Bespoke bath rituals & dual vanity suite',
      'Dedicated airport transfer arrangement on request',
    ],
    image: HOTEL_IMAGES.luxurySuite,
    gallery: [
      HOTEL_IMAGES.luxurySuite,
      HOTEL_IMAGES.premiumSuite,
      HOTEL_IMAGES.luxurySuite2,
    ],
    focalClass: 'object-center',
  },
];
