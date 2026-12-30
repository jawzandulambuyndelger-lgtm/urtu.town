import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Town3DViewer } from './components/Town3DViewer';
import { ApartmentSelector } from './components/ApartmentSelector';
import { WhyUs } from './components/WhyUs';
import { TechnicalSpecs } from './components/TechnicalSpecs';
import { LocationSection } from './components/LocationSection';

import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';


export function App() {
  const [selectedBlockFilter, setSelectedBlockFilter] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-enter');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -80px 0px' });

    pageRef.current.querySelectorAll(':scope > section, :scope > footer')
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleOpenContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectBlockFrom3D = (blockName: string) => {
    setSelectedBlockFilter(blockName);
    const element = document.getElementById('apartments');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-[#0c0e12] text-[#edebe8] selection:bg-[#c5a880] selection:text-[#0c0e12]">
      {/* Navigation */}
      <Navbar onOpenContact={() => handleOpenContact()} />

      {/* Hero Section */}
      <Hero onOpenContact={() => handleOpenContact()} />

      {/* About Project */}
      <About />

      {/* 3D Town & 360 Rotation Viewer */}
      <Town3DViewer onSelectBlock={handleSelectBlockFrom3D} />

      {/* Apartment Floor Plans Selector */}
      <ApartmentSelector
        onSelectUnitForContact={handleOpenContact}
        selectedBlockFilter={selectedBlockFilter}
      />

      {/* 6 Feature Cards (Why URTU TOWN?) */}
      <WhyUs />

      {/* Verified Technical Specifications */}
      <TechnicalSpecs />

      {/* Location & Surroundings */}
      <LocationSection />



      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />


    </div>
  );
}

export default App;
