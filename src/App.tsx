/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { MotionConfig, useMotionValueEvent, useScroll } from 'motion/react';
import Navbar from './components/Navbar';
import HeroCanvas3D from './components/HeroCanvas3D';
import HeroSection from './components/HeroSection';
import ThesisSection from './components/ThesisSection';
import TelemetryMatrixD3 from './components/TelemetryMatrixD3';
import EcosystemBento from './components/EcosystemBento';
import TimelineSection from './components/TimelineSection';
import StackAndFooter from './components/StackAndFooter';

export default function App() {
  const globalScrollRef = useRef(0);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    globalScrollRef.current = latest;
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090B] bg-architectural-grid text-[#FAFAFA]">
        {/* Persistent Scroll-Choreographed 3D Astrolabe */}
        <HeroCanvas3D globalScrollRef={globalScrollRef} />

        {/* Editorial Contrast Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(circle at 75% 35%, rgba(9,9,11,0.08) 0%, rgba(9,9,11,0.68) 58%, rgba(9,9,11,0.9) 100%)',
          }}
        />

        <div className="relative z-10">
          <Navbar />
          <main>
            <HeroSection />
            <ThesisSection />
            <TelemetryMatrixD3 />
            <EcosystemBento />
            <TimelineSection />
            <StackAndFooter />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
