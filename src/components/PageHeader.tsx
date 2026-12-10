import { motion } from 'motion/react';
import { CinematicMedia } from './CinematicMedia';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export function PageHeader({ eyebrow, title, subtitle, image, imageAlt }: PageHeaderProps) {
  return (
    <section className="bg-[#E7DFD2]/55 text-[#302C27] pt-24 pb-8 sm:pt-36 sm:pb-20 border-b border-[#DED7CA]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-2.5 sm:mb-3.5">
            <span className="w-6 h-[1px] bg-[#C0A16B]" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#765B45] font-medium">
              {eyebrow}
            </p>
          </div>
          <h1 className="font-serif font-normal text-[#302C27] text-[clamp(2.1rem,4.2vw,3.85rem)] leading-[1.08]">
            {title}
          </h1>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[17px] text-[#777168] leading-[1.65] sm:leading-[1.75] max-w-xl">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(6% 0 6% 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="aspect-[16/10] overflow-hidden bg-[#FFFFFF] p-1.5 border border-[#DED7CA] shadow-[0_18px_42px_-20px_rgba(48,44,39,0.2)]">
            <CinematicMedia
              sources={[image]}
              alt={imageAlt}
              title={title}
              loading="eager"
              kenBurns="gentle"
              direction="zoom-in"
              hoverZoom={false}
              className="w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
