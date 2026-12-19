import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface RevealWordsProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  immediate?: boolean;
}

export function RevealWords({
  text,
  className = '',
  as = 'h2',
  delay = 0,
  immediate = false,
}: RevealWordsProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '105%', opacity: 0 }}
            animate={immediate ? { y: '0%', opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
            viewport={immediate ? undefined : { once: true, amount: 0.25 }}
            transition={{
              duration: 0.52,
              delay: delay + index * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 22,
}: RevealBlockProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  curtainColor?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Animates strictly transform & opacity:
 * - Soft wipe curtain scales away on scroll reveal
 * - Photo drifts gently slower than the page on scroll
 */
export function ParallaxPhoto({
  src,
  alt,
  width,
  height,
  curtainColor = '#0E1E3A',
  children,
  className = '',
}: ParallaxPhotoProps) {
  const shouldReduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[24px] bg-[#0E1E3A]/10">
        {imgFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0E1E3A] to-[#172D54] p-6 text-center text-white/80 text-sm">
            {alt}
          </div>
        ) : (
          <motion.div
            className="h-[114%] w-full -mt-[7%] will-change-transform"
            style={shouldReduceMotion ? undefined : { y: parallaxY }}
            initial={shouldReduceMotion ? undefined : { scale: 1.08, opacity: 0.85 }}
            whileInView={shouldReduceMotion ? undefined : { scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}

        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-right will-change-transform"
            style={{ backgroundColor: curtainColor }}
            initial={{ scaleX: 1, opacity: 1 }}
            whileInView={{ scaleX: 0, opacity: 0.92 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </div>
      {children}
    </div>
  );
}

interface AnimatedCurrencyProps {
  value: number;
  className?: string;
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function AnimatedCurrency({ value, className = '' }: AnimatedCurrencyProps) {
  const shouldReduceMotion = useReducedMotion();
  const spring = useSpring(value, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }
    spring.set(value);
  }, [value, spring, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [spring, shouldReduceMotion]);

  return (
    <span className={`tabular-nums ${className}`}>
      {inrFormatter.format(shouldReduceMotion ? value : displayValue)}
    </span>
  );
}
