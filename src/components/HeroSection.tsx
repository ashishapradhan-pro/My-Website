import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCheck, MessageCircle } from 'lucide-react';
import { CHAT_SCENARIOS, NAV_LINKS, SITE } from '../data/site';
import { BookButton, BrandLogo } from './BrandMark';
import { RevealWords } from './MotionPrimitives';

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E1E3A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={SITE.businessName}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FD3FF] rounded-lg"
        >
          <BrandLogo variant="dark" size="sm" />
        </a>

        <nav
          aria-label="Sections"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F2F5FA]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FD3FF] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BookButton label="Free audit call" size="sm" />
      </div>
    </header>
  );
}

function ExampleChatPhone() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const [visibleCount, setVisibleCount] = useState(
    shouldReduceMotion ? CHAT_SCENARIOS[0].messages.length : 1
  );
  const [isTyping, setIsTyping] = useState(false);

  const scenario = CHAT_SCENARIOS[activeIndex];

  // Reset message reveal when switching tabs
  useEffect(() => {
    if (shouldReduceMotion) {
      setVisibleCount(scenario.messages.length);
      setIsTyping(false);
      return;
    }

    setVisibleCount(1);
    setIsTyping(false);
  }, [activeIndex, scenario.messages.length, shouldReduceMotion]);

  // Step messages into view with a subtle typing indicator
  useEffect(() => {
    if (shouldReduceMotion) return;
    if (visibleCount >= scenario.messages.length) {
      setIsTyping(false);
      return;
    }

    const nextMessage = scenario.messages[visibleCount];
    const delayBeforeTyping = nextMessage.sender === 'centre' ? 500 : 850;
    const typingDuration = nextMessage.sender === 'centre' ? 950 : 350;

    let showTimer: ReturnType<typeof setTimeout> | undefined;
    const typingTimer = setTimeout(() => {
      if (nextMessage.sender === 'centre') {
        setIsTyping(true);
      }
      showTimer = setTimeout(() => {
        setIsTyping(false);
        setVisibleCount((prev) => prev + 1);
      }, typingDuration);
    }, delayBeforeTyping);

    return () => {
      clearTimeout(typingTimer);
      if (showTimer) clearTimeout(showTimer);
    };
  }, [activeIndex, visibleCount, scenario.messages, shouldReduceMotion]);

  // Auto-advance tabs until someone taps a tab
  useEffect(() => {
    if (shouldReduceMotion || userPicked) return;
    if (visibleCount < scenario.messages.length) return;

    const advanceTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % CHAT_SCENARIOS.length);
    }, 3200);

    return () => clearTimeout(advanceTimer);
  }, [activeIndex, visibleCount, scenario.messages.length, shouldReduceMotion, userPicked]);

  const handleSelectTab = (index: number) => {
    setUserPicked(true);
    setActiveIndex(index);
  };

  return (
    <div className="mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0">
      {/* Interactive scenario tabs */}
      <div
        role="tablist"
        aria-label="Example chat topics"
        className="mb-3 flex items-center gap-1.5 rounded-full bg-[#172D54] p-1.5 border border-white/10"
      >
        {CHAT_SCENARIOS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(idx)}
              className={`flex-1 whitespace-nowrap rounded-full px-1.5 sm:px-2.5 py-2 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FD3FF] ${
                isActive
                  ? 'bg-[#8FD3FF] text-[#0E1E3A]'
                  : 'text-[#F2F5FA]/80 hover:text-white'
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Phone shell */}
      <div className="rounded-[30px] bg-[#081224] p-2.5 shadow-[0_28px_60px_-20px_rgba(4,9,20,0.75)] ring-1 ring-white/12">
        <div className="overflow-hidden rounded-[22px] bg-[#ECEFF4]">
          {/* WhatsApp header bar */}
          <div className="flex items-center gap-3 bg-[#172D54] px-4 py-3 text-white">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8FD3FF] text-[#0E1E3A]">
              <MessageCircle className="h-4.5 w-4.5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold leading-tight text-white">
                {scenario.contactName}
              </p>
              <p className="truncate text-[11px] text-[#F2F5FA]/70">
                {scenario.subtitle}
              </p>
            </div>
          </div>

          {/* Chat messages viewport */}
          <div className="flex min-h-[340px] sm:min-h-[356px] flex-col gap-2.5 p-3.5 bg-[#E7EDF5]">
            <AnimatePresence mode="popLayout" initial={false}>
              {scenario.messages.slice(0, visibleCount).map((msg) => {
                const isCentre = msg.sender === 'centre';
                return (
                  <motion.div
                    key={msg.id}
                    initial={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: 12, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, scale: 0.96 }
                    }
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-[0_1px_2px_rgba(14,30,58,0.08)] ${
                      isCentre
                        ? 'self-end rounded-br-md bg-[#0E1E3A] text-white'
                        : 'self-start rounded-bl-md bg-white text-[#0E1E3A]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                        isCentre ? 'text-[#F2F5FA]/65' : 'text-[#0E1E3A]/55'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isCentre && (
                        <CheckCheck className="h-3.5 w-3.5 text-[#8FD3FF]" />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {isTyping && !shouldReduceMotion && (
                <motion.div
                  key={`typing-${activeIndex}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="self-end rounded-2xl rounded-br-md bg-[#0E1E3A] px-3.5 py-2.5 text-white shadow-sm"
                  aria-label="Typing reply"
                >
                  <div className="flex items-center gap-1">
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[#8FD3FF]"
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
                    />
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[#8FD3FF]"
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[#8FD3FF]"
                      animate={{ opacity: [0.35, 1, 0.35] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs font-medium tracking-wide text-[#F2F5FA]/65">
        Example chat
      </p>
    </div>
  );
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0E1E3A] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Drifting soft highlight glow behind hero (transform & opacity only) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full bg-[#8FD3FF] opacity-[0.14] blur-[110px] will-change-transform"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 32, -22, 0],
                y: [0, 26, -18, 0],
                scale: [1, 1.08, 0.95, 1],
              }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: 'easeInOut' }
        }
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-120px] h-[360px] w-[360px] rounded-full bg-[#172D54] opacity-70 blur-[90px]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center rounded-full bg-[#172D54] border border-white/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#F2F5FA]">
            For {SITE.whoWeHelp} in {SITE.city}
          </div>

          <RevealWords
            as="h1"
            immediate
            text="Stop losing evening enquiries when parents message your centre."
            className="mt-6 text-[2.35rem] leading-[1.04] sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] text-white"
          />

          <motion.p
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#F2F5FA]/80"
          >
            We set up {SITE.offerName}: a WhatsApp reply that answers parents the
            same evening about fees, batch timings and how to book a demo.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col items-start gap-3"
          >
            <BookButton size="lg" />
            <p className="text-sm text-[#F2F5FA]/70">
              Free 1:1 call. You leave with a plan to grow your {SITE.audienceWord}{' '}
              with AI.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <ExampleChatPhone />
        </motion.div>
      </div>
    </section>
  );
}
