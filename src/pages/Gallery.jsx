import { useState } from 'react';
import { motion } from 'framer-motion';
import { galleryImages } from '../data/restaurantConfig';
import GalleryGrid from '../components/GalleryGrid';
import { fadeInUp } from '../data/motion';

const categories = ['all', 'interior', 'food', 'kitchen', 'drinks'];

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? galleryImages : galleryImages.filter((img) => img.category === filter);

  return (
    <>
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&h=800&fit=crop&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/30" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-16 pt-24 sm:pt-40 w-full">
          <motion.span variants={fadeInUp} initial="hidden" animate="visible" className="editorial-rule block mb-4 sm:mb-6" />
          <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-ivory font-medium tracking-tight leading-[0.9]">
            Gallery
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            className="mt-3 sm:mt-4 text-ivory/40 text-sm sm:text-base max-w-md font-light">
            The fire, the plates, the atmosphere. Every moment captured.
          </motion.p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Horizontal scroll filters on mobile */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-10 sm:mb-12" style={{ scrollbarWidth: 'none' }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={'shrink-0 px-4 sm:px-5 py-2.5 rounded-sm text-sm font-medium capitalize transition-all duration-300 cursor-pointer min-h-[44px] ' +
                  (filter === cat ? 'bg-ember text-white shadow-md shadow-ember/25' : 'bg-ivory/5 text-ivory/40 border border-ivory/10 hover:border-ivory/20 hover:text-ivory')}>
                {cat}
              </button>
            ))}
          </div>
          <GalleryGrid images={filtered} />
        </div>
      </section>
    </>
  );
}
