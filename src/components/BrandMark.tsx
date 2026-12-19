import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';

interface LogoMarkProps {
  className?: string;
  tileColor?: string;
  glyphColor?: string;
  cutoutColor?: string;
}

export function LogoMark({
  className = 'h-9 w-9',
  tileColor = '#8FD3FF',
  glyphColor = '#0E1E3A',
  cutoutColor = '#8FD3FF',
}: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill={tileColor} />
      <path
        d="M10 9.5h7.2c5.1 0 8.8 3.6 8.8 8.5s-3.7 8.5-8.8 8.5H10V9.5Z"
        fill={glyphColor}
      />
      <path
        d="M15 14h2.2c2.3 0 3.9 1.6 3.9 4s-1.6 4-3.9 4H15v-8Z"
        fill={cutoutColor}
      />
      <path d="M10 26.5l5-2.5H10v2.5Z" fill={glyphColor} />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const isDark = variant === 'dark';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <LogoMark
        className={size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'}
        tileColor="#8FD3FF"
        glyphColor="#0E1E3A"
        cutoutColor="#8FD3FF"
      />
      <span
        className={`font-[family-name:var(--font-heading)] font-bold tracking-tight ${
          size === 'sm' ? 'text-lg' : 'text-xl'
        } ${isDark ? 'text-white' : 'text-[#0E1E3A]'}`}
      >
        {SITE.businessName}
      </span>
    </span>
  );
}

interface BookButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  fullWidth?: boolean;
}

export function BookButton({
  label = 'Book a free audit call',
  size = 'md',
  className = '',
  fullWidth = false,
}: BookButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm gap-1.5 min-h-[40px]'
      : size === 'lg'
        ? 'px-7 py-4 text-base gap-2 min-h-[54px]'
        : 'px-6 py-3.5 text-sm sm:text-base gap-2 min-h-[48px]';

  return (
    <motion.a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97, y: 0 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center rounded-full bg-[#8FD3FF] text-[#0E1E3A] font-semibold tracking-tight whitespace-nowrap shrink-0 shadow-[0_6px_20px_-6px_rgba(14,30,58,0.35)] hover:bg-[#a6ddff] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#8FD3FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1E3A] transition-colors ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.25} />
    </motion.a>
  );
}
