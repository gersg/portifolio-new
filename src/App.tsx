/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ThesisSection from './components/ThesisSection';
import TelemetryMatrixD3 from './components/TelemetryMatrixD3';
import EcosystemBento from './components/EcosystemBento';
import TimelineSection from './components/TimelineSection';
import StackAndFooter from './components/StackAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060911] bg-engineering-grid text-slate-100">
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
  );
}
