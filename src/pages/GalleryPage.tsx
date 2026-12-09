import { motion } from 'motion/react';
import { PageHeader } from '../components/PageHeader';
import { GalleryShowcase } from '../components/GalleryShowcase';
import { HOTEL_IMAGES } from '../data/hotelData';

export function GalleryPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <PageHeader
        eyebrow="Visual Archive"
        title="Hotel Photography"
        subtitle="Explore Taj Mahal, Lucknow across twilight exteriors, marble-arched lobbies, sunlit suites, candlelit Awadhi dining, landscaped gardens, and J Wellness Circle."
        image={HOTEL_IMAGES.exterior}
        imageAlt="Twilight exterior of Taj Mahal, Lucknow"
      />

      <section className="bg-[#302C27] text-[#F5F1E9] py-14 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1380px] mx-auto">
          <GalleryShowcase theme="dark" />
        </div>
      </section>
    </motion.div>
  );
}
