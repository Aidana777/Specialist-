import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Language, NavItem } from '../data/portfolioData';

interface HeaderProps {
  brand: string;
  nav: NavItem[];
  contactCta: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  langSwitchLabel: string;
  language: Language;
  activeSection: string;
  onLanguageChange: (lang: Language) => void;
}

export function Header({
  brand,
  nav,
  contactCta,
  menuOpenLabel,
  menuCloseLabel,
  langSwitchLabel,
  language,
  activeSection,
  onLanguageChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#03040A]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#F5F7FC] whitespace-nowrap shrink-0 hover:text-[#54D6E8] transition-colors"
        >
          {brand}
        </a>

        {/* Zone 2: Single-line section links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7"
        >
          {nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1.5 text-xs lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#F5F7FC]'
                    : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#54D6E8]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Contact CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={langSwitchLabel}
            className="hidden sm:inline-flex items-center rounded-lg border border-[#29344A] bg-[#121A2B] p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('ru')}
              aria-pressed={language === 'ru'}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'ru'
                  ? 'bg-[#182338] text-[#F5F7FC]'
                  : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#182338] text-[#F5F7FC]'
                  : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contacts"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
          >
            {contactCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? menuCloseLabel : menuOpenLabel}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#29344A] bg-[#121A2B] text-[#F5F7FC] hover:border-[#54D6E8] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#22D3EE]"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-white/10 bg-[#03040A]/95 backdrop-blur-xl px-4 py-5 space-y-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleMobileLinkClick}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F5F7FC] hover:bg-[#182338] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contacts"
                onClick={handleMobileLinkClick}
                className="mt-2 inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
              >
                {contactCta}
              </a>
            </nav>

            <div className="pt-3 border-t border-[#29344A] flex items-center justify-between">
              <span className="text-xs text-[#AAB5C8]">{langSwitchLabel}</span>
              <div className="inline-flex items-center rounded-lg border border-[#29344A] bg-[#121A2B] p-0.5">
                <button
                  type="button"
                  onClick={() => onLanguageChange('ru')}
                  aria-pressed={language === 'ru'}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    language === 'ru'
                      ? 'bg-[#182338] text-[#F5F7FC]'
                      : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  aria-pressed={language === 'en'}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#182338] text-[#F5F7FC]'
                      : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
