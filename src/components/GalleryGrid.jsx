import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { staggerContainer, fadeIn, scaleRotate } from '../data/motion';

const heights = ['h-48 sm:h-56', 'h-64 sm:h-80', 'h-52 sm:h-64', 'h-56 sm:h-72', 'h-72 sm:h-96', 'h-48 sm:h-60'];

export default function GalleryGrid({ images }) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const selected = selectedIdx !== null ? images[selectedIdx] : null;

  function navigate(dir) {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + dir + images.length) % images.length);
  }

  return (
    <>
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.03 }}
        className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
        {images.map((img, i) => (
          <motion.div key={img.id} variants={scaleRotate}
            className={'break-inside-avoid overflow-hidden cursor-pointer group relative ' + heights[i % heights.length]}
            onClick={() => setSelectedIdx(i)} role="button" tabIndex={0}
            aria-label={'View: ' + img.alt}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedIdx(i); } }}>
            <img src={img.src} alt={img.alt}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
              <span className="text-ivory text-xs font-medium uppercase tracking-wider">{img.alt}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-midnight/95 backdrop-blur-xl flex flex-col"
            onClick={() => setSelectedIdx(null)} role="dialog" aria-modal="true" aria-label="Image lightbox">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 shrink-0">
              <span className="text-ivory/50 text-xs sm:text-sm">{selectedIdx + 1} / {images.length}</span>
              <button onClick={() => setSelectedIdx(null)}
                className="w-10 h-10 rounded-full bg-ivory/5 flex items-center justify-center text-ivory/60 hover:bg-ivory/10 hover:text-ivory transition-colors min-h-[44px] min-w-[44px]"
                aria-label="Close lightbox"><X size={20} /></button>
            </div>

            <div className="flex-1 flex items-center justify-center px-2 sm:px-4 pb-4 relative min-h-0" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => navigate(-1)}
                className="absolute left-1 sm:left-4 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-ivory/5 flex items-center justify-center text-ivory/60 hover:bg-ivory/10 hover:text-ivory transition-colors min-h-[44px] min-w-[44px]"
                aria-label="Previous image"><ChevronLeft size={20} /></button>
              <motion.img key={selected.id}
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={selected.src} alt={selected.alt}
                className="max-w-full max-h-[70vh] sm:max-h-[75vh] object-contain rounded-sm" />
              <button onClick={() => navigate(1)}
                className="absolute right-1 sm:right-4 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-ivory/5 flex items-center justify-center text-ivory/60 hover:bg-ivory/10 hover:text-ivory transition-colors min-h-[44px] min-w-[44px]"
                aria-label="Next image"><ChevronRight size={20} /></button>
            </div>

            {/* Filmstrip — scrollable on mobile */}
            <div className="px-4 sm:px-6 pb-4 sm:pb-6 overflow-x-auto shrink-0" style={{ scrollbarWidth: 'none' }}>
              <div className="flex gap-1.5 sm:gap-2 justify-center min-w-max mx-auto">
                {images.map((img, i) => (
                  <button key={img.id} onClick={(e) => { e.stopPropagation(); setSelectedIdx(i); }}
                    className={'w-10 h-7 sm:w-14 sm:h-10 rounded-sm overflow-hidden flex-shrink-0 transition-all duration-200 min-h-[28px] ' +
                      (i === selectedIdx ? 'ring-2 ring-ember ring-offset-1 ring-offset-midnight opacity-100' : 'opacity-40 hover:opacity-70')}>
                    <img src={img.src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
