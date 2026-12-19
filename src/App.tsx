import { MotionConfig } from 'motion/react';
import { HeroSection, TopBar } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import {
  SampleBuildsSection,
  WhatChangesSection,
} from './components/ChangesAndBuilds';
import { ProofCalculator } from './components/ProofCalculator';
import {
  AuditCallSection,
  FounderSection,
  HowItWorksSection,
  QuestionsSection,
} from './components/StepsFounderAuditFaq';
import { ClosingAndFooter } from './components/ClosingAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F2F5FA] text-[#0E1E3A]">
        <TopBar />
        <main>
          <HeroSection />
          <MarqueeSection />
          <WhatChangesSection />
          <SampleBuildsSection />
          <ProofCalculator />
          <HowItWorksSection />
          <FounderSection />
          <AuditCallSection />
          <QuestionsSection />
          <ClosingAndFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
