import { useEffect } from 'react';
/*import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';*/
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import CategorySection from './sections/CategorySection';
import FeaturedSection from './sections/FeaturedSection';
import UndercarriageSection from './sections/UndercarriageSection';
import AttachmentsSection from './sections/AttachmentsSection';
import ValueSection from './sections/ValueSection';
import WearPartsSection from './sections/WearPartsSection';
import CuttingEdgesSection from './sections/CuttingEdgesSection';
import TrackRangeSection from './sections/TrackRangeSection';
import ShippingSection from './sections/ShippingSection';
import TestimonialSection from './sections/TestimonialSection';
import ContactSection from './sections/ContactSection';
import './App.css';

/*gsap.registerPlugin(ScrollTrigger);  */

interface PinnedRange {
  start: number;
  end: number;
  center: number;
}

function App() {
  /*useEffect(() => {
    // Global snap for pinned sections
    const setupGlobalSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter((st: ScrollTrigger) => st.vars.pin)
        .sort((a: ScrollTrigger, b: ScrollTrigger) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges: PinnedRange[] = pinned.map((st: ScrollTrigger) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some((r: PinnedRange) => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;

            const target = pinnedRanges.reduce((closest: number, r: PinnedRange) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: "power2.out"
        }
      });
    };

    // Delay to ensure all ScrollTriggers are created
    const timer = setTimeout(setupGlobalSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st: ScrollTrigger) => st.kill());
    };
  }, []); */

  return (
    <div className="app">
      <Navigation />
      <main className="main-content">
        <HeroSection />
        <CategorySection />
        <FeaturedSection />
        <UndercarriageSection />
        <AttachmentsSection />
        <ValueSection />
        <WearPartsSection />
        <CuttingEdgesSection />
        <TrackRangeSection />
        <ShippingSection />
        <TestimonialSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
