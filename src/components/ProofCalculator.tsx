import { useState } from 'react';
import { BookButton } from './BrandMark';
import { AnimatedCurrency, RevealBlock, RevealWords } from './MotionPrimitives';

const formatINR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function ProofCalculator() {
  const [enquiriesPerMonth, setEnquiriesPerMonth] = useState(60);
  const [missedShare, setMissedShare] = useState(25);
  const [averageFee, setAverageFee] = useState(12000);

  const missedCount = (enquiriesPerMonth * missedShare) / 100;
  const lostMonthly = Math.round(missedCount * averageFee);
  const lostYearly = lostMonthly * 12;

  return (
    <section id="calculator" className="bg-[#F2F5FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <RevealWords
            as="h2"
            text="What missed enquiries cost you"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0E1E3A]"
          />
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#0E1E3A]/75">
              Move the sliders to match your centre and see what unanswered
              enquiries can add up to.
            </p>
          </RevealBlock>
        </div>

        <RevealBlock delay={0.12} className="mt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Sliders panel */}
            <div className="rounded-[24px] bg-white p-6 sm:p-8 lg:col-span-7 shadow-[0_12px_36px_-18px_rgba(14,30,58,0.16)] flex flex-col justify-between">
              <div>
                <p className="text-sm font-bold text-[#0E1E3A]">Your numbers</p>

                <div className="mt-7 space-y-8">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="calc-enquiries"
                        className="text-sm sm:text-base font-medium text-[#0E1E3A]"
                      >
                        Parent enquiries a month
                      </label>
                      <span className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold tabular-nums text-[#0E1E3A]">
                        {enquiriesPerMonth}
                      </span>
                    </div>
                    <input
                      id="calc-enquiries"
                      type="range"
                      min={10}
                      max={300}
                      step={5}
                      value={enquiriesPerMonth}
                      onChange={(e) => setEnquiriesPerMonth(Number(e.target.value))}
                      className="dd-slider mt-3"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#0E1E3A]/55 tabular-nums">
                      <span>10</span>
                      <span>300</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="calc-missed"
                        className="text-sm sm:text-base font-medium text-[#0E1E3A]"
                      >
                        Share who miss a reply or demo
                      </label>
                      <span className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold tabular-nums text-[#0E1E3A]">
                        {missedShare}%
                      </span>
                    </div>
                    <input
                      id="calc-missed"
                      type="range"
                      min={5}
                      max={80}
                      step={5}
                      value={missedShare}
                      onChange={(e) => setMissedShare(Number(e.target.value))}
                      className="dd-slider mt-3"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#0E1E3A]/55 tabular-nums">
                      <span>5%</span>
                      <span>80%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="calc-fee"
                        className="text-sm sm:text-base font-medium text-[#0E1E3A]"
                      >
                        Average fee per admission
                      </label>
                      <span className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold tabular-nums text-[#0E1E3A]">
                        {formatINR.format(averageFee)}
                      </span>
                    </div>
                    <input
                      id="calc-fee"
                      type="range"
                      min={2000}
                      max={100000}
                      step={1000}
                      value={averageFee}
                      onChange={(e) => setAverageFee(Number(e.target.value))}
                      className="dd-slider mt-3"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#0E1E3A]/55 tabular-nums">
                      <span>{formatINR.format(2000)}</span>
                      <span>{formatINR.format(100000)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Result panel */}
            <div className="rounded-[24px] bg-[#0E1E3A] p-6 sm:p-8 lg:col-span-5 text-white flex flex-col justify-between shadow-[0_18px_44px_-18px_rgba(14,30,58,0.45)]">
              <div className="space-y-7">
                <div>
                  <p className="text-sm font-medium text-[#F2F5FA]/70">
                    Lost each month
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold tracking-tight text-white">
                    <AnimatedCurrency value={lostMonthly} />
                  </p>
                </div>

                <div className="border-t border-white/12 pt-6">
                  <p className="text-sm font-medium text-[#F2F5FA]/70">
                    Lost each year
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold tracking-tight text-[#8FD3FF]">
                    <AnimatedCurrency value={lostYearly} />
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <p className="text-sm leading-relaxed text-[#F2F5FA]/75">
                  Your estimate. We go through it on the free audit call.
                </p>
                <div className="mt-5">
                  <BookButton fullWidth size="md" />
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
