import { motion } from 'framer-motion';
import { CalendarDays, Users, Phone } from 'lucide-react';
import { restaurant } from '../data/restaurantConfig';
import ReservationForm from '../components/ReservationForm';
import { fadeInUp, wipeIn } from '../data/motion';

export default function Reservations() {
  return (
    <>
      <section className="relative min-h-[40vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=800&fit=crop&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/30" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-16 pt-24 sm:pt-40 w-full">
          <motion.span variants={fadeInUp} initial="hidden" animate="visible" className="editorial-rule block mb-4 sm:mb-6" />
          <motion.h1 variants={fadeInUp} initial="hidden" animate="visible"
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-ivory font-medium tracking-tight leading-[0.9]">
            Reserve a <span className="italic text-gradient-ember">Table</span>
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            className="mt-3 sm:mt-4 text-ivory/40 text-sm sm:text-base max-w-md font-light">
            Save your spot. We will confirm via WhatsApp.
          </motion.p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 sm:mb-14">
            {[
              { icon: CalendarDays, label: 'Flexible Dates', text: 'Choose any date that works for you' },
              { icon: Users, label: 'Any Party Size', text: 'From intimate dinners to large groups' },
              { icon: Phone, label: 'WhatsApp Confirm', text: 'Instant confirmation via WhatsApp' },
            ].map((f, i) => (
              <motion.div key={f.label} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-midnight-light border border-ivory/5 p-5 sm:p-6 flex items-start gap-3 sm:gap-4 min-h-[80px]">
                <div className="w-10 h-10 rounded-sm bg-ember/10 flex items-center justify-center shrink-0">
                  <f.icon size={18} className="text-ember" />
                </div>
                <div>
                  <h3 className="text-ivory font-medium text-sm">{f.label}</h3>
                  <p className="text-ivory/30 text-xs mt-1">{f.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
            <div className="hidden lg:block lg:col-span-2 relative rounded-sm overflow-hidden min-h-[400px]">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=1000&fit=crop&q=80"
                alt="Restaurant interior" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-script text-ivory/70 text-lg italic">"Every table is a front-row seat."</p>
              </div>
            </div>
            <div className="lg:col-span-3 bg-midnight-light border border-ivory/5 p-5 sm:p-8 lg:p-10">
              <ReservationForm />
            </div>
          </div>

          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mt-10 sm:mt-14 bg-midnight-light border border-ivory/5 p-6 sm:p-8 lg:p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember/30 to-transparent" />
            <h3 className="font-display text-xl sm:text-2xl text-ivory font-medium">Planning a Large Event?</h3>
            <p className="mt-2 sm:mt-3 text-ivory/35 text-sm max-w-md mx-auto font-light">
              Our private dining room seats up to 20 guests. Perfect for birthdays, corporate dinners, and celebrations.
            </p>
            <a href={'https://wa.me/' + restaurant.whatsappPhone + '?text=' + encodeURIComponent('Hi! I would like to inquire about private dining for a group event.')}
              target="_blank" rel="noopener noreferrer"
              className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-6 py-3 bg-teal text-white rounded-sm text-sm font-semibold hover:bg-teal-light transition-colors min-h-[44px]">
              Inquire via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
