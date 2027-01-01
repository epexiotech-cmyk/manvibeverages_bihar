import { Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Purification', href: '#purification' },
  { label: 'Products', href: '#products' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Dealership', href: '#dealership' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isPouring, setIsPouring] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const heroEl = document.getElementById('home');
      const heroH = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setIsPouring(y >= heroH * 0.52 && y < maxScroll * 0.86);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 z-50 w-[90%] pt-3 sm:pt-4 transition-all duration-300">
      <nav
        aria-label="Primary Navigation"
        className={`relative w-full rounded-full transition-all duration-500 ${
          scrolled
            ? 'bg-gradient-to-b from-sky-100/85 via-sky-200/80 to-aqua-sky/35 backdrop-blur-xl shadow-aqua border border-aqua-sky/45 py-2.5 px-4 sm:px-6'
            : 'bg-transparent border border-transparent shadow-none py-3 px-2 sm:px-3'
        }`}
      >
        {/* Subtle water-reservoir surface sheen when scrolled */}
        {scrolled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-1 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
          />
        )}

        {/* Dripping water-reservoir spout bead aligned above the pinned 3D bottle */}
        {scrolled && isPouring && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 left-[16%] lg:left-[23%] -translate-x-1/2"
          >
            <span className="block h-3.5 w-3 rounded-b-full rounded-t-sm bg-gradient-to-b from-sky-300 to-aqua-sky-dark shadow-sm animate-pulse" />
          </span>
        )}

        <div className="relative flex items-center justify-between gap-4">
          {/* Left: Brand Lockup */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua-sky rounded-full pr-2"
          >
            <img
              src={siteConfig.assets.logos.drop}
              alt={`${siteConfig.companyName} drop icon`}
              className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
            />
            <img
              src={siteConfig.assets.logos.name}
              alt={siteConfig.companyName}
              className="h-5 sm:h-6 w-auto object-contain"
            />
          </a>

          {/* Center: Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-semibold text-royal-blue/90 hover:text-royal-blue hover:bg-white/60 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <a
              href="#dealership"
              className="hidden sm:inline-flex items-center gap-2 rounded-full royal-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-royal hover:brightness-110 active:scale-[0.98] transition-all"
            >
              <MessageCircle className="h-4 w-4 text-aqua-sky-soft" />
              <span>Order / Enquire</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-royal-blue hover:bg-white transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-down Drawer */}
      <div
        className={`lg:hidden w-full overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[420px] opacity-100 mt-2' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="rounded-3xl bg-white/95 backdrop-blur-lg border border-aqua-sky/25 shadow-royal p-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-ink hover:bg-aqua-sky-light/60 hover:text-royal-blue transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-aqua-sky/15">
            <a
              href="#dealership"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full royal-gradient px-5 py-3 text-sm font-semibold text-white shadow-royal"
            >
              <MessageCircle className="h-4 w-4 text-aqua-sky-soft" />
              <span>Order / Enquire</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
