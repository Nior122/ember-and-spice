import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowRight, Send } from 'lucide-react';
import { InstagramIcon, TwitterIcon, FacebookIcon } from './BrandIcons';
import { restaurant } from '../data/restaurantConfig';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../data/motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  }

  return (
    <footer className="relative bg-midnight grain-overlay">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ember/30 to-transparent" />

      {/* Newsletter */}
      <div className="border-b border-ivory/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8">
            <div>
              <motion.h3 variants={fadeInUp} className="font-display text-xl sm:text-2xl lg:text-3xl text-ivory font-medium">
                Stay in the <span className="text-gradient-ember">loop</span>
              </motion.h3>
              <motion.p variants={fadeInUp} className="mt-2 text-ivory/40 text-sm max-w-md">
                New dishes, events, and stories from the kitchen. Never more than twice a month.
              </motion.p>
            </div>
            <motion.div variants={fadeInUp} className="w-full lg:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 text-teal font-medium text-sm py-3">
                  <Send size={14} /> You are in! Check your inbox.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com" required
                    className="px-4 sm:px-5 py-3 bg-ivory/5 border border-ivory/10 rounded-sm text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-ember/50 focus:ring-1 focus:ring-ember/30 transition-all w-full lg:w-72 min-h-[44px]" />
                  <button type="submit"
                    className="px-5 sm:px-6 py-3 bg-ember text-white rounded-sm text-sm font-semibold hover:bg-ember-dark transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 min-h-[44px]">
                    Subscribe <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-18">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-block group">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-ivory tracking-tight transition-colors group-hover:text-ember">
                {restaurant.name.split(' & ')[0]}
              </span>
              <span className="font-script text-ember text-lg sm:text-xl">&amp;</span>
              <span className="font-display text-2xl sm:text-3xl font-light text-ivory/50 italic tracking-tight">
                {restaurant.name.split(' & ')[1]}
              </span>
            </Link>
            <p className="mt-4 text-ivory/35 text-sm leading-relaxed max-w-xs">
              {restaurant.tagline}. Modern Nigerian small plates grilled to perfection in Victoria Island, Lagos.
            </p>
            <div className="flex gap-3 mt-5">
              {[{href:restaurant.social.instagram,Icon:InstagramIcon,l:'Instagram'},{href:restaurant.social.twitter,Icon:TwitterIcon,l:'Twitter'},{href:restaurant.social.facebook,Icon:FacebookIcon,l:'Facebook'}].map(({href,Icon,l}) => (
                <a key={l} href={href} target="_blank" rel="noopener noreferrer" aria-label={l}
                  className="w-10 h-10 rounded-full bg-ivory/5 flex items-center justify-center text-ivory/40 hover:bg-ember hover:text-white transition-all duration-300 min-h-[44px] min-w-[44px]">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm text-ivory/60 uppercase tracking-widest mb-4">Navigate</h4>
            <nav className="flex flex-col gap-2.5">
              {[{to:'/menu',l:'Full Menu'},{to:'/about',l:'Our Story'},{to:'/gallery',l:'Gallery'},{to:'/contact',l:'Contact'}].map((lnk) => (
                <Link key={lnk.to} to={lnk.to}
                  className="text-sm text-ivory/35 hover:text-ember transition-colors w-fit group flex items-center gap-1.5 min-h-[44px]">
                  <span className="w-0 group-hover:w-3 transition-all duration-300 h-px bg-ember" />
                  {lnk.l}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm text-ivory/60 uppercase tracking-widest mb-4">Visit Us</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-ember mt-0.5 shrink-0" />
                <span className="text-ivory/40">{restaurant.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock size={14} className="text-ember mt-0.5 shrink-0" />
                <div className="text-ivory/40">
                  <div>Mon-Sat: {restaurant.hours.weekday}</div>
                  <div>Sun: {restaurant.hours.sunday}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-ember shrink-0" />
                <a href={'tel:' + restaurant.phone} className="text-ivory/40 hover:text-ember transition-colors">{restaurant.phone}</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm text-ivory/60 uppercase tracking-widest mb-4">Reserve</h4>
            <p className="text-ivory/35 text-sm mb-4">Secure your table for an evening of fire and flavor.</p>
            <Link to="/reservations"
              className="inline-flex items-center gap-2 px-6 py-3 bg-ember text-white rounded-sm text-sm font-semibold hover:bg-ember-dark transition-colors min-h-[44px]">
              Reserve Now <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 pt-6 border-t border-ivory/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ivory/20 text-xs">© {new Date().getFullYear()} {restaurant.name}. All rights reserved.</p>
          <div className="flex gap-6 text-ivory/20 text-xs">
            <span className="hover:text-ivory/40 transition-colors cursor-pointer min-h-[44px] flex items-center">Privacy</span>
            <span className="hover:text-ivory/40 transition-colors cursor-pointer min-h-[44px] flex items-center">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
