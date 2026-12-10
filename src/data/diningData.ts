import { HOTEL_IMAGES } from './hotelData';

export interface DiningVenue {
  id: string;
  name: string;
  cuisine: string;
  serviceWindow: string;
  seatingStyle: string;
  tagline: string;
  shortDescription: string;
  description: string;
  signatureHighlights: string[];
  image: string;
  gallery: string[];
  focalClass: string;
}

export const DINING_DATA: DiningVenue[] = [
  {
    id: 'oudhyana',
    name: 'Oudhyana',
    cuisine: 'Authentic Awadhi & Royal Nawabi',
    serviceWindow: 'Lunch & Dinner',
    seatingStyle: 'Intimate Heritage Dining Room',
    tagline: 'Slow-cooked in traditional lagan, degh, and patila vessels.',
    shortDescription:
      'Slow-cooked Awadhi dum recipes, delicate kebabs, and fragrant biryanis crafted in heritage copper vessels.',
    description:
      'Taj Mahal, Lucknow’s celebrated specialty restaurant honours centuries-old Awadhi culinary lineages. Master chefs prepare delicate dum dishes, melt-in-the-mouth kebabs, and fragrant biryanis using hand-pounded spices and heirloom techniques.',
    signatureHighlights: [
      'Heirloom Awadhi Dum Pukht preparations',
      'Traditional copper lagan and degh slow cooking',
      'Curated wine & beverage pairings in a candlelit setting',
    ],
    image: HOTEL_IMAGES.oudhyana,
    gallery: [HOTEL_IMAGES.oudhyana, HOTEL_IMAGES.oudhyanaCuisine, HOTEL_IMAGES.gourmetTable],
    focalClass: 'object-center',
  },
  {
    id: 'sahib-cafe',
    name: 'Sahib Café',
    cuisine: 'Multi-Cuisine & Global Selections',
    serviceWindow: 'All-Day Dining & Breakfast',
    seatingStyle: 'Sunlit Indoor Dining',
    tagline: 'From morning Lucknowi delicacies to international favourites.',
    shortDescription:
      'Sunlit all-day dining celebrating morning Lucknowi delicacies alongside Indian and international favourites.',
    description:
      'An inviting all-day dining room celebrating global flavours alongside comforting Indian classics. Sahib Café hosts the hotel’s signature morning breakfast spread as well as leisurely lunches and dinners.',
    signatureHighlights: [
      'Signature morning breakfast buffet & à la carte service',
      'Regional Indian specialties alongside European & Asian plates',
      'Warm sunlit interiors ideal for business lunches and family dining',
    ],
    image: HOTEL_IMAGES.sahibCafe,
    gallery: [HOTEL_IMAGES.sahibCafe, HOTEL_IMAGES.diningRoom, HOTEL_IMAGES.sahibCafeDining],
    focalClass: 'object-center',
  },
  {
    id: 'saqi',
    name: 'Saqi',
    cuisine: 'Colonial-Inspired Bar & Lounge',
    serviceWindow: '5:00 PM – 11:45 PM',
    seatingStyle: 'Evening Lounge & Bar',
    tagline: 'Herb-infused cocktails, rare spirits, and refined evening beats.',
    shortDescription:
      'Colonial-inspired evening lounge serving botanical cocktails, rare single malts, and artisanal small plates.',
    description:
      'Named after the poetic cupbearer of classic verse, Saqi pairs colonial-inspired warmth with imaginative botanical cocktails, fine single malts, curated wines, and artisanal bar plates.',
    signatureHighlights: [
      'Botanical and herb-infused signature cocktails',
      'Curated cellar of international wines & single malts',
      'Artisanal small plates and contemporary evening ambience',
    ],
    image: HOTEL_IMAGES.saqi,
    gallery: [HOTEL_IMAGES.saqi, HOTEL_IMAGES.saqiLounge],
    focalClass: 'object-center',
  },
  {
    id: 'alfresco',
    name: 'Alfresco / Verandah',
    cuisine: 'Seasonal Poolside Grills & Continental',
    serviceWindow: 'Oct – Mar · Seasonal',
    seatingStyle: 'Open-Air Poolside Terrace',
    tagline: 'Starlit dining beneath swaying palms beside the pool.',
    shortDescription:
      'Starlit poolside terrace beneath swaying palms offering wood-fired continental grills and Indian classics.',
    description:
      'During Lucknow’s pleasant winter and spring months, dining moves outdoors beneath swaying palms beside the swimming pool—serving wood-fired continental grills and Indian favourites under the open sky.',
    signatureHighlights: [
      'Open-air evening dining overlooking the pool',
      'Char-grilled continental & Indian selections',
      'Available seasonally from October through March',
    ],
    image: HOTEL_IMAGES.alfresco,
    gallery: [HOTEL_IMAGES.alfresco, HOTEL_IMAGES.gardensPool, HOTEL_IMAGES.courtyardGardens],
    focalClass: 'object-center',
  },
];
