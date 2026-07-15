import { useState } from 'react';
import { motion } from 'framer-motion';
import { menuCategories } from '../data/restaurantConfig';
import MenuCategory from '../components/MenuCategory';
import ChefsPickCard from '../components/ChefsPickCard';
import { fadeInUp } from '../data/motion';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const filtered = activeCategory === 'all' ? menuCategories : menuCategories.filter((c) => c.id === activeCategory);

  return (
    <>
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=800&fit=crop&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/30" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-16 pt-24 sm:pt-40 w-full">
          <motion.span variants={fadeInUp} initial="hidden" animate="visible" className="editorial-rule block mb-4 sm:mb-6" />
          <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-ivory font-medium tracking-tight leading-[0.9]">
            Our <span className="italic text-gradient-ember">Menu</span>
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            className="mt-3 sm:mt-4 text-ivory/40 text-sm sm:text-base max-w-md font-light">
            Every dish, every category, every story.
          </motion.p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">

          {/* Horizontal scroll filter pills on mobile */}
          <div className="mb-10 sm:mb-14 pb-4 sm:pb-6 border-b border-ivory/5 sticky top-14 sm:top-20 z-30 bg-midnight/95 backdrop-blur-xl -mx-4 sm:-mx-8 lg:-mx-12 px-4 sm:px-8 lg:px-12">
            <div className="flex gap-2 overflow-x-auto pb-1 -mb-1" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <button onClick={() => setActiveCategory('all')}
                className={'shrink-0 px-4 sm:px-5 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 cursor-pointer min-h-[44px] ' +
                  (activeCategory === 'all' ? 'bg-ember text-white shadow-md shadow-ember/25' : 'bg-ivory/5 text-ivory/40 border border-ivory/10 hover:border-ivory/20 hover:text-ivory')}>
                All
              </button>
              {menuCategories.map((cat) => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={'shrink-0 px-4 sm:px-5 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 cursor-pointer min-h-[44px] ' +
                    (activeCategory === cat.id ? 'bg-ember text-white shadow-md shadow-ember/25' : 'bg-ivory/5 text-ivory/40 border border-ivory/10 hover:border-ivory/20 hover:text-ivory')}>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-14 sm:mb-20">
            <ChefsPickCard compact />
          </div>

          <div>
            {filtered.map((category) => (
              <MenuCategory key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
