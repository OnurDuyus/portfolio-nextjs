'use client';

/**
 * Navbar — Sticky navigasyon çubuğu.
 * Scroll'da arka planı değişir; mobilde hamburger menü açılır.
 * Tüm linklere smooth scroll uygulanır.
 */

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Nav Linkleri ─────────────────────────────────────────────────────────────
const navLinks = [
  { label: 'Hakkımda', href: '#about' },
  { label: 'Yetenekler', href: '#skills' },
  { label: 'Projeler', href: '#projects' },
  { label: 'İletişim', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Scroll pozisyonunu izle
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Aktif section'ı belirle
      const sections = navLinks.map((l) => l.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menü açıkken body scroll'unu engelle
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Smooth scroll — link tıklandığında
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setIsMenuOpen(false);
    },
    []
  );

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass border-b border-dark-border shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="section-container flex items-center justify-between h-16 md:h-20"
          aria-label="Ana navigasyon"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-accent rounded-lg"
            aria-label="Ana sayfaya git"
          >
            <span
              className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center
                         font-bold text-white font-display text-sm
                         group-hover:scale-110 transition-transform duration-200"
              aria-hidden="true"
            >
              AD
            </span>
            <span className="font-display font-bold text-lg text-light group-hover:text-accent transition-colors">
              Alex<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Masaüstü linkler */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                    focus:outline-none focus:ring-2 focus:ring-accent
                    ${
                      activeSection === href.slice(1)
                        ? 'text-accent'
                        : 'text-light-muted hover:text-light'
                    }`}
                  aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                >
                  {label}
                  {activeSection === href.slice(1) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Masaüstü CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-sm py-2 px-4"
              aria-label="CV'yi indir"
            >
              CV İndir
            </a>
          </div>

          {/* Hamburger — mobil */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-accent transition-colors
                       hover:bg-dark-card"
            aria-label={isMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`block w-5 h-0.5 bg-light transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-light transition-all duration-300 mt-1 ${
                isMenuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-light transition-all duration-300 mt-1 ${
                isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobil menü overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Arka plan karartma */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />

            {/* Mobil menü paneli */}
            <motion.div
              id="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-dark-card border-l border-dark-border
                         flex flex-col pt-20 pb-8 px-6 md:hidden"
              role="dialog"
              aria-label="Mobil navigasyon menüsü"
            >
              <nav>
                <ul className="space-y-2" role="list">
                  {navLinks.map(({ label, href }, i) => (
                    <motion.li
                      key={href}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <a
                        href={href}
                        onClick={(e) => handleNavClick(e, href)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium
                          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent
                          ${
                            activeSection === href.slice(1)
                              ? 'bg-accent/10 text-accent'
                              : 'text-light-muted hover:bg-dark-muted/40 hover:text-light'
                          }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            activeSection === href.slice(1) ? 'bg-accent' : 'bg-dark-border'
                          }`}
                          aria-hidden="true"
                        />
                        {label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-6 border-t border-dark-border">
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center text-sm"
                >
                  CV İndir
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
