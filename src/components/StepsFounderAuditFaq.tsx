import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { AUDIT_BENEFITS, FAQ_ITEMS, SITE, STEPS } from '../data/site';
import { BookButton, LogoMark } from './BrandMark';
import { RevealBlock, RevealWords } from './MotionPrimitives';

export function HowItWorksSection() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#0E1E3A]/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <RevealWords
            as="h2"
            text="How it works"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E1E3A]"
          />
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0E1E3A]/75">
              Three calm steps from your first call to live replies on WhatsApp.
            </p>
          </RevealBlock>
        </div>

        <div ref={containerRef} className="relative mt-14">
          {/* Desktop connecting highlight bar that draws itself on scroll */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-7 right-7 h-2 rounded-full bg-[#0E1E3A]/10 overflow-hidden"
          >
            <motion.div
              className="h-full w-full origin-left rounded-full bg-[#8FD3FF] will-change-transform"
              style={
                shouldReduceMotion ? { scaleX: 1 } : { scaleX: lineScale }
              }
            />
          </div>

          {/* Mobile vertical connecting highlight bar */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-7 bottom-7 left-[26px] w-2 rounded-full bg-[#0E1E3A]/10 overflow-hidden"
          >
            <motion.div
              className="h-full w-full origin-top rounded-full bg-[#8FD3FF] will-change-transform"
              style={
                shouldReduceMotion ? { scaleY: 1 } : { scaleY: lineScale }
              }
            />
          </div>

          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex gap-5 md:block"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#8FD3FF] font-[family-name:var(--font-heading)] text-lg font-bold text-[#0E1E3A] shadow-[0_8px_20px_-10px_rgba(14,30,58,0.3)]">
                  {step.number}
                </div>
                <div className="md:mt-6">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0E1E3A]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#0E1E3A]/75">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FounderSection() {
  return (
    <section className="bg-[#F2F5FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          <RevealBlock className="md:col-span-5 lg:col-span-4">
            <div className="mx-auto max-w-[320px] md:max-w-none aspect-[4/5] rounded-[24px] bg-[#8FD3FF] flex items-center justify-center p-10 shadow-[0_18px_40px_-18px_rgba(14,30,58,0.22)]">
              <LogoMark
                className="h-36 w-36 sm:h-44 sm:w-44"
                tileColor="#0E1E3A"
                glyphColor="#8FD3FF"
                cutoutColor="#0E1E3A"
              />
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="md:col-span-7 lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E1E3A]">
              {SITE.founderName}
            </h2>
            <p className="mt-2 text-base sm:text-lg font-semibold text-[#0E1E3A]/75">
              Founder, {SITE.businessName}
            </p>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#0E1E3A]/80">
              {SITE.aboutLine}
            </p>
            <div className="mt-8">
              <BookButton
                label={`Book a free call with ${SITE.founderFirstName}`}
                size="lg"
              />
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

export function AuditCallSection() {
  return (
    <section className="bg-[#F2F5FA] pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#0E1E3A] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 text-white shadow-[0_24px_60px_-24px_rgba(14,30,58,0.5)]">
          <div className="max-w-3xl">
            <RevealWords
              as="h2"
              text="Get your AI growth plan in a free 1:1 call"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AUDIT_BENEFITS.map((item, idx) => (
              <RevealBlock
                key={item.title}
                delay={idx * 0.08}
                className="rounded-[20px] bg-[#172D54] p-6 border border-white/10"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8FD3FF] text-[#0E1E3A]">
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-bold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F2F5FA]/75">
                  {item.body}
                </p>
              </RevealBlock>
            ))}
          </div>

          <div className="mt-10">
            <BookButton size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="questions"
      className="bg-white py-20 sm:py-24 lg:py-28 border-t border-[#0E1E3A]/8"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealWords
          as="h2"
          text="Your questions answered"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E1E3A]"
        />

        <div className="mt-10 divide-y divide-[#0E1E3A]/12 border-y border-[#0E1E3A]/12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1E3A] rounded-lg"
                >
                  <span className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#0E1E3A]">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F5FA] text-[#0E1E3A]"
                  >
                    <ChevronDown className="h-5 w-5" strokeWidth={2.2} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${item.id}`}
                      role="region"
                      initial={
                        shouldReduceMotion ? undefined : { opacity: 0, y: -6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion ? undefined : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="pb-6 pr-8 sm:pr-12"
                    >
                      <p className="text-base leading-relaxed text-[#0E1E3A]/75">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
