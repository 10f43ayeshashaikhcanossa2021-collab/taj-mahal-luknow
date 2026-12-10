import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClass =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col max-w-3xl ${alignClass} ${className}`}
    >
      {eyebrow && (
        <div className="flex items-center gap-3 mb-2.5 sm:mb-3.5">
          <span
            className="w-6 h-[1px] bg-[#C0A16B]/85 inline-block"
            aria-hidden="true"
          />
          <span
            className={`text-[11px] tracking-[0.24em] uppercase font-medium ${
              isDark ? 'text-[#C0A16B]' : 'text-[#765B45]'
            }`}
          >
            {eyebrow}
          </span>
          {align === 'center' && (
            <span
              className="w-6 h-[1px] bg-[#C0A16B]/85 inline-block"
              aria-hidden="true"
            />
          )}
        </div>
      )}
      <h2
        className={`font-serif font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(1.9rem,3.6vw,3.35rem)] ${
          isDark ? 'text-[#F5F1E9]' : 'text-[#302C27]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2.5 sm:mt-4 text-[14.5px] sm:text-base leading-[1.65] sm:leading-[1.75] max-w-[62ch] ${
            isDark ? 'text-[#E7DFD2]/85' : 'text-[#777168]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
