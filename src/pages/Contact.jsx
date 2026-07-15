import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Navigation, ExternalLink } from 'lucide-react';
import { InstagramIcon, TwitterIcon, FacebookIcon } from '../components/BrandIcons';
import { restaurant } from '../data/restaurantConfig';
import { fadeInUp, slideInLeft, slideInRight } from '../data/motion';

export default function Contact() {
  return (
    <>
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=1600&h=800&fit=crop&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/30" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-16 pt-24 sm:pt-40 w-full">
          <motion.span variants={fadeInUp} initial="hidden" animate="visible" className="editorial-rule block mb-4 sm:mb-6" />
          <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-ivory font-medium tracking-tight leading-[0.9]">
            Get in <span className="italic text-gradient-ember">Touch</span>
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            className="mt-3 sm:mt-4 text-ivory/40 text-sm sm:text-base max-w-md font-light">
            Find us, call us, or drop a message on Instagram.
          </motion.p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
            <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-5">
              <motion.span variants={fadeInUp} className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium block mb-3">Reach Out</motion.span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-ivory font-medium tracking-tight mb-8 sm:mb-10">
                Visit <span className="italic text-gradient-ember">Us</span>
              </h2>
              <div className="space-y-5 sm:space-y-7">
                {[
                  { icon: MapPin, label: 'Address', value: restaurant.address, link: 'https://maps.google.com/?q=' + encodeURIComponent(restaurant.mapQuery) },
                  { icon: Phone, label: 'Phone', value: restaurant.phone, link: 'tel:' + restaurant.phone },
                  { icon: Mail, label: 'Email', value: restaurant.email, link: 'mailto:' + restaurant.email },
                  { icon: Clock, label: 'Hours', value: 'Mon-Sat: ' + restaurant.hours.weekday + ' | Sun: ' + restaurant.hours.sunday, link: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 sm:gap-4 group">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-ember/10 flex items-center justify-center shrink-0 group-hover:bg-ember/20 transition-colors">
                      <item.icon size={16} className="text-ember" />
                    </div>
                    <div>
                      <p className="text-ivory/30 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener noreferrer"
                          className="text-ivory/70 text-sm hover:text-ember transition-colors flex items-center gap-1.5 font-medium min-h-[44px] items-center">
                          {item.value} <ExternalLink size={11} />
                        </a>
                      ) : (
                        <p className="text-ivory/70 text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 sm:mt-10 bg-midnight-light border border-ivory/5 p-5 sm:p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-teal/30 to-transparent" />
                <h3 className="font-display text-sm sm:text-base text-ivory font-medium mb-2 flex items-center gap-2">
                  <Navigation size={14} className="text-teal" /> Getting Here
                </h3>
                <p className="text-ivory/35 text-xs sm:text-sm leading-relaxed font-light">
                  We are located on Adeola Odeku Street, one of Victoria Island's main roads. Free parking is available behind the building.
                  Landmark: opposite the Eko Hotel roundabout. Look for the orange door.
                </p>
              </div>

              <div className="mt-6 sm:mt-8">
                <p className="text-ivory/30 text-xs uppercase tracking-[0.25em] font-medium mb-3">Follow Our Journey</p>
                <div className="flex flex-wrap gap-3">
                  {[{href:restaurant.social.instagram,Icon:InstagramIcon,l:'Instagram',c:'hover:bg-pink-500'},{href:restaurant.social.twitter,Icon:TwitterIcon,l:'Twitter',c:'hover:bg-sky-500'},{href:restaurant.social.facebook,Icon:FacebookIcon,l:'Facebook',c:'hover:bg-blue-600'}].map((s) => (
                    <a key={s.l} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.l}
                      className={'inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-ivory/5 text-ivory/50 rounded-sm text-xs font-medium hover:text-white transition-all duration-300 min-h-[44px] ' + s.c}>
                      <s.Icon size={14} /> {s.l}
                    </a>
                  ))}
                </div>
              </div>

              <a href={'https://wa.me/' + restaurant.whatsappPhone}
                target="_blank" rel="noopener noreferrer"
                className="mt-6 sm:mt-8 inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-teal text-white rounded-sm font-semibold text-sm hover:bg-teal-light transition-colors shadow-lg shadow-teal/20 min-h-[48px]">
                Chat on WhatsApp
              </a>
            </motion.div>

            <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
              <div className="rounded-sm overflow-hidden border border-ivory/5 h-[300px] sm:h-[400px] lg:h-full lg:min-h-[500px]">
                <iframe
                  src={'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7!2d3.4!3d6.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjQnMDAuMCJTIDDCsDI0JzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1'}
                  width="100%" height="100%" style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1)' }} allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="Ember & Spice location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
