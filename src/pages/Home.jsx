import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { restaurant, menuCategories, testimonials } from '../data/restaurantConfig';
import ChefsPickCard from '../components/ChefsPickCard';
import DishCard from '../components/DishCard';
import { fadeInUp, staggerContainer, slideInLeft, slideInRight, wipeIn, splitTextWord } from '../data/motion';

const heroImage = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&h=1000&fit=crop&q=80';
const storyImage = 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1000&h=1200&fit=crop&q=80';
const galleryTeaser = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=800&fit=crop&q=80',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&h=800&fit=crop&q=80',
];

function HorizontalTestimonials() {
  const containerRef = useRef(null);
  return (
    <div className="relative">
      <div ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-4 -mx-4 sm:-mx-8 lg:-mx-12 px-4 sm:px-8 lg:px-12"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {testimonials.map((t, i) => (
          <motion.div key={t.id}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="snap-start shrink-0 w-[85vw] sm:w-[45vw] lg:w-[35vw] bg-midnight-light border border-ivory/5 p-6 sm:p-10 min-h-[200px]">
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={14} className="text-gold fill-gold" />
              ))}
            </div>
            <Quote size={20} className="text-ember/20 mb-3" />
            <p className="text-ivory/70 text-sm sm:text-lg leading-relaxed font-light italic">"{t.text}"</p>
            <p className="mt-4 text-ember font-medium text-sm tracking-wide">{t.author}</p>
          </motion.div>
        ))}
      </div>
      <div className="absolute left-0 top-0 bottom-4 w-8 sm:w-16 bg-gradient-to-r from-midnight to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-4 w-8 sm:w-16 bg-gradient-to-l from-midnight to-transparent pointer-events-none" />
    </div>
  );
}

export default function Home() {
  const previewDishes = menuCategories.flatMap((cat) => cat.dishes.slice(0, 1));
  const featuredDishes = previewDishes.slice(0, 4);

  return (
    <>
      <section className="relative h-[85vh] sm:h-screen min-h-[550px] overflow-hidden bg-midnight">
        <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}>
          <img src={heroImage} alt="" className="w-full h-full object-cover opacity-60" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/70 to-transparent" />
        <motion.div className="absolute top-1/4 right-[15%] w-20 sm:w-32 h-20 sm:h-32 border border-ember/20 rounded-full hidden sm:block"
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }} transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }} />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
            <motion.div initial="hidden" animate="visible" className="max-w-xl sm:max-w-2xl">
              <motion.div variants={fadeInUp}>
                <span className="editorial-rule mb-4 sm:mb-6 block" />
              </motion.div>
              <motion.div variants={fadeInUp}>
                <span className="inline-block text-ivory/40 text-xs sm:text-sm uppercase tracking-[0.2em] font-medium mb-3 sm:mb-4">
                  {restaurant.tagline}
                </span>
              </motion.div>
              <motion.h1 variants={fadeInUp}
                className="font-display text-4xl sm:text-6xl lg:text-8xl xl:text-9xl text-ivory font-medium leading-[0.9] tracking-tight">
                Where Fire<br />
                <span className="italic text-gradient-ember">Meets Flavor</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="mt-4 sm:mt-6 text-ivory/50 text-sm sm:text-base lg:text-lg max-w-sm sm:max-w-md leading-relaxed font-light">
                Grilled over open flame, seasoned with soul. Modern Nigerian small plates in Victoria Island, Lagos.
              </motion.p>
              <motion.div variants={fadeInUp} className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/reservations"
                  className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-ember text-white rounded-sm font-semibold text-sm overflow-hidden transition-all hover:shadow-2xl hover:shadow-ember/30 min-h-[48px]">
                  <span className="relative z-10">Reserve a Table</span>
                  <ArrowRight size={16} className="relative z-10 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/menu"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border border-ivory/20 text-ivory/80 rounded-sm font-semibold text-sm hover:bg-ivory/5 hover:border-ivory/40 transition-all min-h-[48px]">
                  View the Menu
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-48 bg-gradient-to-t from-midnight via-midnight/80 to-transparent" />
      </section>

      <section className="py-12 sm:py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
            <div className="editorial-rule" />
            <span className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium">Signature Dish</span>
          </motion.div>
          <ChefsPickCard />
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 bg-midnight-light/30 border-y border-ivory/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
            <div>
              <motion.span variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium">From the Kitchen</motion.span>
              <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="font-display text-2xl sm:text-4xl lg:text-5xl text-ivory font-medium tracking-tight mt-2 sm:mt-3">
                A Taste of Our <span className="italic text-gradient-ember">Menu</span>
              </motion.h2>
            </div>
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Link to="/menu" className="inline-flex items-center gap-2 text-ivory/40 hover:text-ivory transition-colors text-sm font-medium group">
                View Full Menu <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {featuredDishes.map((dish) => (<DishCard key={dish.id} dish={dish} />))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0">
            <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 relative z-10">
              <div className="relative overflow-hidden">
                <img src={storyImage} alt="Chef Adaeze" className="w-full h-[350px] sm:h-[500px] lg:h-[600px] object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
              </div>
            </motion.div>
            <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-6 lg:col-start-7 lg:row-start-1 relative z-20 lg:-ml-24 lg:mt-20 bg-midnight/90 backdrop-blur-xl p-6 sm:p-8 lg:p-12 border border-ivory/5">
              <motion.span variants={fadeInUp} className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium block mb-3">Our Story</motion.span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl text-ivory font-medium leading-tight tracking-tight">
                Born in <span className="italic text-gradient-ember">Enugu</span>, Raised Over Fire
              </h2>
              <p className="mt-4 sm:mt-6 text-ivory/40 text-sm sm:text-base leading-relaxed font-light">
                {restaurant.story.bio.substring(0, 280)}...
              </p>
              <div className="mt-4 editorial-rule" />
              <Link to="/about" className="mt-6 sm:mt-8 inline-flex items-center gap-2 text-ember hover:text-ember-glow transition-colors font-semibold text-sm group">
                Read Full Story <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 bg-midnight-light/30 border-y border-ivory/5">
        <div className="mb-8 sm:mb-10 px-4 sm:px-8 lg:px-12 max-w-[1400px] mx-auto">
          <motion.span variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium">Word of Mouth</motion.span>
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-2xl sm:text-4xl lg:text-5xl text-ivory font-medium tracking-tight mt-2 sm:mt-3">
            What People <span className="italic text-gradient-teal">Say</span>
          </motion.h2>
        </div>
        <HorizontalTestimonials />
      </section>

      <section className="py-12 sm:py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
            <div>
              <motion.span variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium">The Vibe</motion.span>
              <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="font-display text-2xl sm:text-4xl lg:text-5xl text-ivory font-medium tracking-tight mt-2 sm:mt-3">
                Step <span className="italic text-gradient-ember">Inside</span>
              </motion.h2>
            </div>
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Link to="/gallery" className="inline-flex items-center gap-2 text-ivory/40 hover:text-ivory transition-colors text-sm font-medium group">
                View Gallery <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {galleryTeaser.map((src, i) => (
              <motion.div key={i} variants={wipeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={'overflow-hidden border border-ivory/5 ' + (i === 1 ? 'row-span-2' : '')}>
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-midnight-light/50 border-t border-ivory/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-ivory/5">
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center md:text-left md:pr-10">
              <p className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium mb-2">Location</p>
              <p className="text-ivory/60 text-sm">{restaurant.address}</p>
            </motion.div>
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-center md:text-left md:px-10">
              <p className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium mb-2">Hours</p>
              <p className="text-ivory/60 text-sm">Mon-Sat: {restaurant.hours.weekday}</p>
              <p className="text-ivory/60 text-sm">Sun: {restaurant.hours.sunday}</p>
            </motion.div>
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="flex items-center justify-center md:justify-start md:pl-10">
              <Link to="/reservations" className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-ember text-white rounded-sm font-semibold text-sm hover:bg-ember-dark transition-all shadow-lg shadow-ember/20 min-h-[48px]">
                Reserve a Table <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
