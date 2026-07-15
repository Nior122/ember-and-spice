import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import { pageTransition } from '../data/motion';

function CustomCursor() {
  return (
    <motion.div
      className="fixed w-5 h-5 rounded-full border border-ember/50 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
      animate={{
        x: typeof window !== 'undefined' ? undefined : 0,
        y: typeof window !== 'undefined' ? undefined : 0,
      }}
      style={{ x: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
    />
  );
}

function useCustomCursor() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const dot = document.querySelector('[data-cursor-dot]');
    if (!dot) return;

    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onEnterInteractive = () => dot.classList.add('scale-[2.5]', 'border-ember', 'bg-ember/10');
    const onLeaveInteractive = () => dot.classList.remove('scale-[2.5]', 'border-ember', 'bg-ember/10');

    const tick = () => {
      curX += (mouseX - curX) * 0.15;
      curY += (mouseY - curY) * 0.15;
      dot.style.transform = 'translate(' + (curX - 10) + 'px, ' + (curY - 10) + 'px)';
      requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    requestAnimationFrame(tick);

    const interactives = document.querySelectorAll('a, button, [role="button"], input, select, textarea');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive);
      el.addEventListener('mouseleave', onLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive);
        el.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, []);
}

export default function Layout({ children }) {
  const location = useLocation();
  useCustomCursor();

  return (
    <div className="min-h-screen flex flex-col bg-midnight">
      <div data-cursor-dot className="fixed w-5 h-5 rounded-full border border-ivory/30 pointer-events-none z-[9999] mix-blend-difference hidden lg:block transition-[width,height,border-color,background-color] duration-200" />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} variants={pageTransition} initial="initial" animate="animate" exit="exit">
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
