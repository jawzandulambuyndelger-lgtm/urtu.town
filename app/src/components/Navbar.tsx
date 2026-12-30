import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenContact: (unitCode?: string) => void;
}

const navLinks = [
  { name: 'Төслийн тухай', href: '#about' },
  { name: '3D хотхон', href: '#tour' },
  { name: 'Өрөөний сонголт', href: '#homes' },
  { name: 'Давуу талууд', href: '#features' },
  { name: 'Техникийн үзүүлэлт', href: '#specs' },
  { name: 'Байршил', href: '#location' },
  { name: 'Холбоо барих', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>();

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 40);
      const readingLine = window.innerHeight * 0.3;
      const activeLink = navLinks.find(({ href }) => {
        const bounds = document.getElementById(href.slice(1))?.getBoundingClientRect();
        return bounds && bounds.top <= readingLine && bounds.bottom > readingLine;
      });
      setActiveHref(activeLink?.href);
    };
    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', updateNavigation);
    return () => {
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0c0e12]/90 backdrop-blur-md border-b border-[#222836] shadow-xl py-3.5'
          : 'bg-[#0c0e12]/90 backdrop-blur-md py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" aria-label="URTU TOWN нүүр хуудас" className="flex shrink-0 items-center gap-3 text-white transition-colors hover:text-[#e5c583]">
            <img
              src="/images/urtu-header-mark.png"
              alt=""
              width={160}
              height={96}
              className="w-12 sm:w-14 h-auto"
            />
            <span className="flex flex-col font-heading text-base sm:text-lg font-extrabold leading-none tracking-[0.12em]">
              <span>URTU</span>
              <span>TOWN</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.name === 'Холбоо барих') {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                aria-current={activeHref === link.href ? 'location' : undefined}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-[#cbd5e1] hover:text-[#d4af37] hover:bg-white/5 aria-[current=location]:bg-[#d4af37]/15 aria-[current=location]:text-[#fcebc7]"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => onOpenContact()}
              className="p-2 rounded-lg bg-[#141822] text-[#d4af37] border border-[#2a3040]"
              aria-label="Холбоо барих"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#141822] text-[#e2e8f0] border border-[#2a3040] hover:text-white"
              aria-label="Цэс нээх"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-[#0c0e13]/98 backdrop-blur-xl border-b border-[#222836] px-5 py-6 shadow-2xl transition-all">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={activeHref === link.href ? 'location' : undefined}
                className="py-2.5 px-4 rounded-xl text-sm font-medium transition-colors text-[#e2e8f0] hover:bg-white/5 hover:text-[#d4af37] aria-[current=location]:bg-[#d4af37]/15 aria-[current=location]:text-[#fcebc7]"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-[#1f2430] flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-xs text-[#94a3b8] px-2">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Баянзүрх дүүрэг, Амгалан өртөөний хойд талд</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b89658] text-[#0c0e12] font-bold text-sm shadow-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Холбоо барих & Зөвлөгөө авах
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
