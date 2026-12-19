import { useRef } from 'react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/site';

export function MarqueeSection() {
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  const setPlaybackRate = (rate: number) => {
    [rowOneRef.current, rowTwoRef.current].forEach((el) => {
      if (!el || typeof el.getAnimations !== 'function') return;
      el.getAnimations().forEach((anim) => {
        anim.playbackRate = rate;
      });
    });
  };

  // Repeated sufficiently so 50% translate loops seamlessly even on wide screens
  const rowOneItems = [
    ...MARQUEE_ROW_ONE,
    ...MARQUEE_ROW_ONE,
    ...MARQUEE_ROW_ONE,
    ...MARQUEE_ROW_ONE,
  ];
  const rowTwoItems = [
    ...MARQUEE_ROW_TWO,
    ...MARQUEE_ROW_TWO,
    ...MARQUEE_ROW_TWO,
    ...MARQUEE_ROW_TWO,
  ];

  return (
    <section
      aria-label="What we set up"
      onMouseEnter={() => setPlaybackRate(0.28)}
      onMouseLeave={() => setPlaybackRate(1)}
      className="relative w-full overflow-hidden bg-[#081224] py-7 sm:py-9 border-y border-white/10"
    >
      {/* Row 1: big and bold in white heading font */}
      <div className="w-full overflow-hidden">
        <div
          ref={rowOneRef}
          className="dd-marquee-track dd-marquee-left items-center"
        >
          {rowOneItems.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center shrink-0 whitespace-nowrap"
            >
              <span className="font-[family-name:var(--font-heading)] text-2xl sm:text-4xl font-bold tracking-tight text-white px-5 sm:px-7">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#8FD3FF]"
              />
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: solid uppercase wide-tracked body font at ~60% off-white, opposite direction */}
      <div className="mt-4 sm:mt-5 w-full overflow-hidden">
        <div
          ref={rowTwoRef}
          className="dd-marquee-track dd-marquee-right items-center"
        >
          {rowTwoItems.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="inline-flex items-center shrink-0 whitespace-nowrap"
            >
              <span className="text-xs sm:text-base font-semibold uppercase tracking-[0.22em] text-[#F2F5FA]/60 px-5 sm:px-7">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8FD3FF]"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
