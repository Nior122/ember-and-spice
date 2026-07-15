import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Flame, Heart, Users } from 'lucide-react';
import { restaurant } from '../data/restaurantConfig';
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from '../data/motion';

const milestones = [
  { year: '2019', title: 'The Seed', text: 'Adaeze returns from London with a dream and a recipe book full of ideas.' },
  { year: '2020', title: 'First Pop-Up', text: 'Sold out 3 consecutive pop-up nights in Ikoyi. The word begins to spread.' },
  { year: '2021', title: 'Doors Open', text: 'Ember & Spice opens its doors on Adeola Odeku Street, Victoria Island.' },
  { year: '2022', title: 'Best New Restaurant', text: 'Named Best New Restaurant by Lagos Food & Drink Festival.' },
  { year: '2023', title: 'Expansion', text: 'Expanded to 80 seats, added private dining, and launched the cocktail programme.' },
  { year: '2024', title: 'What is Next', text: 'A second location is in the works. Same fire, new neighborhood.' },
];

const values = [
  { icon: Flame, title: 'Real Fire, Real Flavor', text: 'We grill over charcoal and open flame. No shortcuts, no gas, no compromises.' },
  { icon: Heart, title: 'Local First', text: 'Our ingredients come from Nigerian farms and markets. We know our suppliers by name.' },
  { icon: Users, title: 'Community', text: 'This is a gathering place. Every table should feel like a celebration.' },
  { icon: Award, title: 'Excellence', text: 'Every plate leaves this kitchen only when we would be proud to eat it ourselves.' },
];

function ParallaxImage({ src, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.img style={{ y }} src={src} alt={alt}
        className="w-full h-[350px] sm:h-[500px] lg:h-[650px] object-cover scale-110" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
    </div>
  );
}

export default function About() {
  return (
    <>
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&h=800&fit=crop&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/30" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-16 pt-24 sm:pt-40 w-full">
          <motion.span variants={fadeInUp} initial="hidden" animate="visible" className="editorial-rule block mb-4 sm:mb-6" />
          <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-ivory font-medium tracking-tight leading-[0.9]">
            Our <span className="italic text-gradient-ember">Story</span>
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            className="mt-3 sm:mt-4 text-ivory/40 text-sm sm:text-base max-w-md font-light">
            Fire, tradition, and a little bit of rebellion.
          </motion.p>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0">
            <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-6">
              <ParallaxImage src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900&h=1100&fit=crop&q=80"
                alt={restaurant.story.founder} />
              <div className="mt-4 flex items-center gap-4">
                <div className="editorial-rule" />
                <div>
                  <p className="font-display text-lg sm:text-xl text-ivory font-medium">{restaurant.story.founder}</p>
                  <p className="text-ivory/30 text-sm">{restaurant.story.founderTitle}</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-5 lg:col-start-8 lg:row-start-1 flex flex-col justify-center lg:-mt-32">
              <span className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium mb-3">Meet the Founder</span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl text-ivory font-medium leading-tight tracking-tight">
                {restaurant.story.founder}
              </h2>
              <p className="mt-4 sm:mt-6 text-ivory/40 text-sm sm:text-base leading-relaxed font-light">{restaurant.story.bio}</p>
              <div className="mt-4 editorial-rule" />
              <blockquote className="mt-6 sm:mt-8 relative">
                <div className="absolute -left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-ember to-transparent" />
                <p className="font-script text-ember/70 text-lg sm:text-xl lg:text-2xl leading-relaxed pl-5 italic">"{restaurant.story.philosophy}"</p>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 bg-midnight-light/30 border-y border-ivory/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 mb-8 sm:mb-10">
          <motion.span variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium">Our Pillars</motion.span>
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-2xl sm:text-4xl lg:text-5xl text-ivory font-medium tracking-tight mt-2 sm:mt-3">
            What We <span className="italic text-gradient-teal">Stand For</span>
          </motion.h2>
        </div>
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-4 pb-4 -mx-4 sm:-mx-8 lg:-mx-12 px-4 sm:px-8 lg:px-12" style={{ scrollbarWidth: 'none' }}>
          {values.map((v) => (
            <motion.div key={v.title} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="snap-start shrink-0 w-[80vw] sm:w-[45vw] lg:w-[22vw] bg-midnight border border-ivory/5 p-6 sm:p-8 lg:p-10 flex flex-col min-h-[200px]">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-sm bg-ember/10 flex items-center justify-center mb-4 sm:mb-6">
                <v.icon size={20} className="text-ember" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-ivory font-medium">{v.title}</h3>
              <div className="editorial-rule mt-3 mb-3" />
              <p className="text-ivory/35 text-sm leading-relaxed font-light">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-12 sm:mb-16">
            <motion.span variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium">Since 2019</motion.span>
            <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="font-display text-2xl sm:text-4xl lg:text-5xl text-ivory font-medium tracking-tight mt-2 sm:mt-3">
              Our <span className="italic text-gradient-ember">Journey</span>
            </motion.h2>
          </div>
          <div className="relative">
            <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-ember/40 via-ivory/10 to-transparent" />
            {milestones.map((m, i) => (
              <motion.div key={m.year}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-start gap-4 sm:gap-0 mb-10 sm:mb-16">
                <div className="absolute left-5 sm:left-1/2 w-3 h-3 bg-ember rounded-full -translate-x-1.5 mt-2 z-10 shadow-lg shadow-ember/30" />
                <div className="pl-10 sm:pl-0 sm:w-1/2 sm:pr-12 sm:text-right">
                  {i % 2 === 0 && <div className="hidden sm:block"><span className="font-display text-3xl lg:text-4xl font-light text-gradient-ember">{m.year}</span>
                  <h3 className="font-display text-lg sm:text-xl text-ivory font-medium mt-1">{m.title}</h3>
                  <p className="mt-2 text-ivory/35 text-sm leading-relaxed font-light">{m.text}</p></div>}
                </div>
                <div className="sm:hidden pl-4">
                  <span className="font-display text-2xl font-light text-gradient-ember">{m.year}</span>
                  <h3 className="font-display text-lg text-ivory font-medium mt-1">{m.title}</h3>
                  <p className="mt-1 text-ivory/35 text-sm leading-relaxed font-light">{m.text}</p>
                </div>
                <div className="hidden sm:block sm:w-1/2 sm:pl-12">
                  {i % 2 !== 0 && <div><span className="font-display text-3xl lg:text-4xl font-light text-gradient-ember">{m.year}</span>
                  <h3 className="font-display text-lg sm:text-xl text-ivory font-medium mt-1">{m.title}</h3>
                  <p className="mt-2 text-ivory/35 text-sm leading-relaxed font-light">{m.text}</p></div>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
