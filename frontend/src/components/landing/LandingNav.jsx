import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LANDING_NAV_LINKS } from '../../lib/landingContent';
import { useTheme } from '../../context/ThemeContext';

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line/80 bg-surface/95 shadow-glass backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center transition-transform hover:scale-[1.02]">
          <img src={isDark ? '/icon-dark.png' : '/icon-light.png'} alt="SplitNest" className="h-10 w-10 md:hidden" />
          <img src={isDark ? '/logo-dark-nav.png' : '/logo-light-nav.png'} alt="SplitNest Logo" className="hidden h-12 w-auto md:block" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LANDING_NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="landing-nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link to="/login" className="btn-ghost hidden text-sm sm:inline-flex">
            Log in
          </Link>
          <Link to="/signup" className="btn-primary py-2.5 text-sm shadow-md hover:shadow-lg">
            Get Started Free <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
