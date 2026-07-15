import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { restaurant } from '../data/restaurantConfig';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'Our Story' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isHome = location.pathname === '/';
  const headerBg = scrolled || !isHome
    ? 'bg-midnight/95 backdrop-blur-xl border-b border-ivory/5'
    : 'bg-transparent';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
        <div className={headerBg}>
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between h-14 sm:h-20">
            <Link to="/" className="flex items-baseline gap-0.5 group" aria-label={restaurant.name + ' home'}>
              <span className="font-display text-xl sm:text-3xl font-semibold text-ivory tracking-tight transition-colors group-hover:text-ember">
                {restaurant.name.split(' & ')[0]}
              </span>
              <span className="font-script text-ember text-base sm:text-xl">&amp;</span>
              <span className="font-display text-xl sm:text-3xl font-light text-ivory/70 italic tracking-tight transition-colors group-hover:text-ivory">
                {restaurant.name.split(' & ')[1]}
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}
                  className="group relative px-4 py-2 text-sm font-medium transition-colors duration-300">
                  <span className={location.pathname === link.to ? 'text-ember' : 'text-ivory/60 group-hover:text-ivory'}>
                    {link.label}
                  </span>
                  {location.pathname === link.to && (
                    <motion.div layoutId="nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-ember rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                </Link>
              ))}
              <Link to="/reservations"
                className="ml-4 group relative px-6 py-2.5 bg-ember text-white rounded-full text-sm font-semibold overflow-hidden transition-all hover:shadow-lg hover:shadow-ember/25">
                <span className="relative z-10 flex items-center gap-1.5">
                  Reserve <ArrowRight size={14} />
                </span>
              </Link>
            </nav>

            <button
              className="lg:hidden w-11 h-11 flex items-center justify-center text-ivory relative z-50 min-h-[44px] min-w-[44px]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-midnight/98 backdrop-blur-2xl lg:hidden flex flex-col">
            <div className="h-14 sm:h-20 shrink-0" />
            <nav className="flex-1 flex flex-col items-center justify-center gap-1 px-6 overflow-y-auto" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.div key={link.to}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  <Link to={link.to}
                    className={'block text-center font-display text-3xl sm:text-5xl font-light tracking-tight transition-colors py-2.5 min-h-[48px] flex items-center ' +
                      (location.pathname === link.to ? 'text-ember' : 'text-ivory/50 hover:text-ivory')}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }} transition={{ delay: 0.3, duration: 0.35 }} className="mt-6 pb-8">
                <Link to="/reservations"
                  className="inline-flex items-center gap-2 px-10 py-4 bg-ember text-white rounded-full text-lg font-semibold hover:bg-ember-dark transition-colors min-h-[48px]">
                  Reserve a Table <ArrowRight size={20} />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
