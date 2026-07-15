import { motion } from 'framer-motion';
import { Flame, ArrowUpRight } from 'lucide-react';
import { chefsPick } from '../data/restaurantConfig';
import { chefsPickVariant, fadeInUp, staggerContainer } from '../data/motion';

function formatPrice(n) { return '₦' + n.toLocaleString(); }

export default function ChefsPickCard({ compact = false }) {
  if (compact) {
    return (
      <motion.div variants={chefsPickVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
        className="relative rounded-sm overflow-hidden group bg-midnight-light border border-ivory/5">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div
            className="relative h-64 sm:h-80 overflow-hidden">
            <img src={chefsPick.image} alt={chefsPick.imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center relative">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ember/15 text-ember rounded-sm text-xs font-semibold uppercase tracking-widest mb-4 w-fit">
              <Flame size={12} /> Chef's Pick
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-ivory font-medium leading-tight">{chefsPick.name}</h3>
            <p className="text-ivory/50 text-sm mt-3 leading-relaxed line-clamp-2">{chefsPick.description}</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-ember font-display text-xl font-semibold">{formatPrice(chefsPick.price)}</span>
              <span className="px-2.5 py-0.5 bg-teal/15 text-teal rounded-sm text-xs font-medium uppercase">{chefsPick.category}</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div variants={chefsPickVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}
      className="relative group">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 bg-midnight-light border border-ivory/5 overflow-hidden">
        {/* Image takes 60% on desktop */}
        <div className="lg:col-span-3 relative h-[350px] sm:h-[450px] lg:h-auto min-h-[400px] overflow-hidden">
          <motion.img
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            src={chefsPick.image}
            alt={chefsPick.imageAlt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-midnight-light/80 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-light via-transparent to-transparent lg:hidden" />

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute top-6 left-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-ember text-white rounded-sm text-xs font-bold uppercase tracking-widest shadow-lg shadow-ember/30">
              <Flame size={14} /> Chef's Pick
            </span>
          </motion.div>
        </div>

        {/* Story takes 40% */}
        <div className="lg:col-span-2 p-8 sm:p-10 lg:p-12 flex flex-col justify-center relative">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeInUp} className="editorial-rule mb-8" />

            <motion.h3 variants={fadeInUp}
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-ivory font-medium leading-[1.1] tracking-tight">
              {chefsPick.name}
            </motion.h3>

            <motion.p variants={fadeInUp} className="text-ivory/50 text-base mt-5 leading-relaxed">
              {chefsPick.description}
            </motion.p>

            <motion.blockquote variants={fadeInUp} className="mt-8 relative">
              <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-ember to-transparent" />
              <p className="font-script text-ember/80 text-xl leading-relaxed pl-5">"{chefsPick.story}"</p>
            </motion.blockquote>

            <motion.div variants={fadeInUp} className="mt-8 flex items-center gap-5">
              <span className="font-display text-3xl font-semibold text-gradient-ember">{formatPrice(chefsPick.price)}</span>
              <span className="px-3 py-1 bg-teal/10 text-teal rounded-sm text-xs font-medium uppercase tracking-wider">{chefsPick.category}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating shadow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-ember/10 via-transparent to-teal/10 rounded-lg -z-10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </motion.div>
  );
}
