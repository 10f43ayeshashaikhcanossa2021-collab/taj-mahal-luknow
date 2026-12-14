# Taj Mahal, Lucknow

An editorial luxury hospitality web application for **Taj Mahal, Lucknow** in Vipin Khand, Gomti Nagar — showcasing Awadhi heritage, guest rooms and suites, signature dining, holistic wellness, curated celebrations, and official reservation channels.

---

## Features & Pages

- **Home (`/`)**
  - **Cinematic Hero & Booking Strip**: Multi-scene hero showcase with direct room availability search and concierge triggers.
  - **The Sanctuary & Highlights**: Architectural overview alongside key property metrics and check-in/check-out details.
  - **Rooms & Suites (`98 Rooms & 10 Suites`)**: Mughal scalloped gold arch-framed accommodation cards arranged in a continuous looped carousel that advances smoothly every 5 seconds, complete with navigation arrows and pagination controls.
  - **Culinary Heritage**: Four signature dining venues (**Oudhyana**, **Sahib Café**, **Saqi**, and **Alfresco / Verandah**) presented in custom transparent gold medallion frames with smooth cross-dissolving photography, subtle floating animations, and a balanced 2×2 mobile / 4-column desktop gallery grid.
  - **Leisure & J Wellness Circle**: Editorial split showcases highlighting poolside lawns, lakeside jogging paths, and Ayurvedic spa rituals.
  - **Weddings, Conferences & Galas**: Interactive venue selector paired with a vertical showcase card featuring full-width venue photography on top and capacity, occasions, and enquiry details below.
  - **Curated Offers & Visual Chronicle**: Seasonal privilege cards and a continuous left-to-right horizontal photography marquee with category filters, pause/play controls, and a full-screen lightbox viewer.
  - **Location & Concierge**: Interactive OpenStreetMap view with recenter, fullscreen, external directions links, arrival guidance, FAQs, and a direct concierge enquiry modal.
- **Rooms (`/rooms`)**: Filterable catalogue (`All`, `Rooms`, `Suites`) with detailed suite amenity modals.
- **Dining (`/dining`)**: Editorial profiles of Oudhyana, Sahib Café, Saqi, and Alfresco / Verandah with table reservation enquiries.
- **Experiences (`/experiences`)**: J Wellness Circle, recreation grounds, and private banquet & event venues.
- **Offers (`/offers`)**: Official Taj privilege packages, inclusions, and terms.
- **Gallery (`/gallery`)**: Categorised photography archive with full-screen slideshow lightbox.

---

## Tech Stack

- **Framework**: React 19, TypeScript, React Router DOM 7
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` display serif + `Inter` body sans)
- **Motion & Carousels**: `motion`, `swiper`, `lenis`, `lucide-react`

---

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── public/
│   └── assets/                  # Frame graphics and static visual assets
└── src/
    ├── components/              # Reusable UI sections, cards, media reels, modals
    ├── data/                    # Curated hotel, rooms, dining, venue, and gallery data
    ├── layouts/                 # Shared navigation & footer layout
    ├── pages/                   # Home, Rooms, Dining, Experiences, Offers, GalleryPage
    ├── App.tsx                  # Route configuration and booking/concierge modal state
    ├── index.css                # Tailwind CSS v4 theme tokens, marquee, and clip paths
    └── main.tsx                 # Application entry point and error boundary
```

---

## Getting Started

**Prerequisites:** Node.js (v18+ recommended) and npm.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server (runs on port `3000`):**
   ```bash
   npm run dev
   ```

3. **Type-check:**
   ```bash
   npm run lint
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```
