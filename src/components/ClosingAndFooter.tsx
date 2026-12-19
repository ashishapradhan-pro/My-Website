import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE } from '../data/site';
import { BookButton, BrandLogo } from './BrandMark';
import { RevealWords } from './MotionPrimitives';

export function ClosingAndFooter() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-[#0E1E3A] py-24 sm:py-32 text-white"
      >
        {!imgFailed && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-10%] will-change-transform"
            style={shouldReduceMotion ? undefined : { y: bgY }}
          >
            <img
              src="/images/place.jpg"
              alt="Calm, sunlit interior of a modern coaching centre classroom in Pune"
              width={1200}
              height={800}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}

        {/* Measured dark navy scrim for strong contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0E1E3A]/82"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealWords
            as="h2"
            text="Keep your front desk calm when evening enquiries arrive."
            className="mx-auto max-w-3xl text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-white"
          />
          <div className="mt-9 flex justify-center">
            <BookButton size="lg" />
          </div>
        </div>
      </section>

      <footer className="bg-[#081224] pb-20 md:pb-10 pt-10 text-white border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <a
            href="#top"
            aria-label={SITE.businessName}
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FD3FF]"
          >
            <BrandLogo variant="dark" size="sm" />
          </a>

          <p className="text-sm text-[#F2F5FA]/70">{SITE.city}</p>
        </div>
      </footer>

      {/* Mobile sticky bottom CTA bar (kept compact so total sticky height stays under 15%) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-[#0E1E3A]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <BookButton size="sm" fullWidth className="min-h-[44px] text-sm" />
      </div>
    </>
  );
}
