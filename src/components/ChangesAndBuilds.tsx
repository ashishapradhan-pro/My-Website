import { motion, useReducedMotion } from 'motion/react';
import { CalendarCheck, Clock, MessageSquare, Wallet } from 'lucide-react';
import { CHANGES_CARDS, SAMPLE_BUILDS } from '../data/site';
import { ParallaxPhoto, RevealBlock, RevealWords } from './MotionPrimitives';

const iconMap = {
  wallet: Wallet,
  clock: Clock,
  calendar: CalendarCheck,
};

export function WhatChangesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="what-changes" className="bg-[#F2F5FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <RevealWords
            as="h2"
            text="What changes for you"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E1E3A]"
          />
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0E1E3A]/75">
              You answer a few questions once and check every reply before it goes
              live. We handle the setup on your WhatsApp.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CHANGES_CARDS.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <motion.article
                key={card.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                className="flex flex-col rounded-[24px] bg-white p-7 sm:p-8 shadow-[0_12px_36px_-18px_rgba(14,30,58,0.16)]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#8FD3FF] text-[#0E1E3A]">
                  <Icon className="h-8 w-8" strokeWidth={2} />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold leading-snug tracking-[-0.02em] text-[#0E1E3A]">
                  {card.heading}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#0E1E3A]/75">
                  {card.body}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SampleBuildsSection() {
  return (
    <section
      id="sample-builds"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#0E1E3A]/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <RevealWords
            as="h2"
            text="See what we set up for your centre"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E1E3A]"
          />
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0E1E3A]/75">
              Three practical reply flows working together inside one WhatsApp
              setup.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-14 space-y-20 sm:space-y-24 lg:space-y-28">
          {SAMPLE_BUILDS.map((build, idx) => {
            const photoFirst = idx % 2 === 0;
            const bubbleRight = idx % 2 === 0;
            return (
              <div
                key={build.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`lg:col-span-6 ${
                    photoFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ParallaxPhoto
                    src={build.image}
                    alt={build.imageAlt}
                    width={1200}
                    height={800}
                    curtainColor="#0E1E3A"
                  >
                    {/* Coded overlapping chat notification card */}
                    <RevealBlock
                      delay={0.22}
                      y={16}
                      className={`mt-4 sm:mt-0 sm:absolute sm:bottom-5 ${
                        bubbleRight ? 'sm:right-5' : 'sm:left-5'
                      } sm:max-w-[270px] rounded-[20px] bg-white p-4 shadow-[0_18px_40px_-14px_rgba(14,30,58,0.28)] border border-[#0E1E3A]/10`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8FD3FF] text-[#0E1E3A]">
                          <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </span>
                        <span className="text-xs font-bold text-[#0E1E3A]">
                          {build.bubbleTitle}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-snug text-[#0E1E3A]/85">
                        “{build.bubbleText}”
                      </p>
                      <p className="mt-1.5 text-xs font-semibold text-[#0E1E3A]">
                        {build.bubbleReply}
                      </p>
                    </RevealBlock>
                  </ParallaxPhoto>
                </div>

                <RevealBlock
                  className={`lg:col-span-6 ${
                    photoFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="inline-block rounded-full bg-[#8FD3FF] px-3.5 py-1 text-xs font-bold text-[#0E1E3A]">
                    {build.label}
                  </p>
                  <h3 className="mt-4 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0E1E3A]">
                    {build.title}
                  </h3>

                  <div className="mt-7 space-y-6">
                    <div className="border-t border-[#0E1E3A]/12 pt-5">
                      <h4 className="text-sm font-bold text-[#0E1E3A]">
                        What you get
                      </h4>
                      <p className="mt-2 text-base leading-relaxed text-[#0E1E3A]/75">
                        {build.whatYouGet}
                      </p>
                    </div>

                    <div className="border-t border-[#0E1E3A]/12 pt-5">
                      <h4 className="text-sm font-bold text-[#0E1E3A]">
                        What changes for you
                      </h4>
                      <p className="mt-2 text-base leading-relaxed text-[#0E1E3A]/75">
                        {build.whatChanges}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
