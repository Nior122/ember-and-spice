import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Copy, Send, Calendar, Clock, User, Phone } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../data/motion';

const timeSlots = ['12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM','2:30 PM','5:00 PM','5:30 PM','6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM','10:00 PM'];
const partyOptions = [1, 2, 3, 4, 5, 6, 7, 8, '9+'];

function generateWhatsAppUrl(name, phone, date, time, partySize) {
  const msg = 'Hi Ember & Spice!\n\nI would like to reserve a table:\n\nName: ' + name + '\nPhone: ' + phone + '\nDate: ' + date + '\nTime: ' + time + '\nParty Size: ' + partySize + ' guest(s)\n\nThank you!';
  return 'https://wa.me/2348123456789?text=' + encodeURIComponent(msg);
}

export default function ReservationForm() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', partySize: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    if (!form.date) errs.date = 'Date is required';
    if (!form.time) errs.time = 'Time is required';
    if (!form.partySize) errs.partySize = 'Party size is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setWhatsappUrl(generateWhatsAppUrl(form.name, form.phone, form.date, form.time, form.partySize));
    setSubmitted(true);
  }

  function copyDetails() {
    const text = 'Reservation at Ember & Spice\nName: ' + form.name + '\nPhone: ' + form.phone + '\nDate: ' + form.date + '\nTime: ' + form.time + '\nParty Size: ' + form.partySize;
    navigator.clipboard.writeText(text).catch(() => {});
  }

  const inputBase = 'w-full px-4 py-3.5 rounded-sm border border-ivory/10 bg-midnight-light/50 text-ivory placeholder:text-ivory/25 focus:outline-none focus:border-ember/40 focus:ring-1 focus:ring-ember/20 transition-all text-sm min-h-[48px]';
  const errorClass = 'border-paprika/50 focus:ring-paprika/30 focus:border-paprika';

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="text-center py-12 sm:py-20">
          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}>
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-teal/15 flex items-center justify-center mx-auto">
              <CheckCircle size={40} className="text-teal" />
            </div>
          </motion.div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-ivory font-medium mt-6 sm:mt-8">Reservation Ready!</h2>
          <p className="text-ivory/40 mt-3 max-w-md mx-auto text-sm px-4">
            Your table for <strong className="text-ivory">{form.partySize}</strong> on <strong className="text-ivory">{form.date}</strong> at <strong className="text-ivory">{form.time}</strong> is almost confirmed.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-teal text-white rounded-sm font-semibold hover:bg-teal-light transition-colors text-sm min-h-[48px]">
              <Send size={16} /> Send via WhatsApp
            </a>
            <button onClick={copyDetails}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border border-ivory/15 text-ivory/70 rounded-sm font-semibold hover:bg-ivory/5 hover:text-ivory transition-colors text-sm min-h-[48px]">
              <Copy size={16} /> Copy Details
            </button>
          </div>
          <button onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', date: '', time: '', partySize: '' }); }}
            className="mt-6 text-ember text-sm font-medium hover:text-ember-glow transition-colors min-h-[44px]">Make another reservation</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={handleSubmit} variants={staggerContainer} initial="hidden" animate="visible"
          className="space-y-4 sm:space-y-5" noValidate>
          <motion.div variants={fadeInUp}>
            <label htmlFor="res-name" className="block text-xs font-medium text-ivory/40 mb-1.5 uppercase tracking-wider">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/20" />
              <input id="res-name" type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                className={inputBase + ' pl-10' + (errors.name ? ' ' + errorClass : '')} placeholder="Your full name" />
            </div>
            {errors.name && <p className="text-paprika text-xs mt-1">{errors.name}</p>}
          </motion.div>
          <motion.div variants={fadeInUp}>
            <label htmlFor="res-phone" className="block text-xs font-medium text-ivory/40 mb-1.5 uppercase tracking-wider">Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/20" />
              <input id="res-phone" type="tel" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}
                className={inputBase + ' pl-10' + (errors.phone ? ' ' + errorClass : '')} placeholder="+234 ..." />
            </div>
            {errors.phone && <p className="text-paprika text-xs mt-1">{errors.phone}</p>}
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <motion.div variants={fadeInUp}>
              <label htmlFor="res-date" className="block text-xs font-medium text-ivory/40 mb-1.5 uppercase tracking-wider">Date</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/20 pointer-events-none" />
                <input id="res-date" type="date" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})}
                  className={inputBase + ' pl-10' + (errors.date ? ' ' + errorClass : '')} />
              </div>
              {errors.date && <p className="text-paprika text-xs mt-1">{errors.date}</p>}
            </motion.div>
            <motion.div variants={fadeInUp}>
              <label htmlFor="res-time" className="block text-xs font-medium text-ivory/40 mb-1.5 uppercase tracking-wider">Time</label>
              <div className="relative">
                <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/20 pointer-events-none" />
                <select id="res-time" value={form.time} onChange={(e) => setForm({...form, time: e.target.value})}
                  className={inputBase + ' pl-10 appearance-none' + (errors.time ? ' ' + errorClass : '')}>
                  <option value="">Select time</option>
                  {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              {errors.time && <p className="text-paprika text-xs mt-1">{errors.time}</p>}
            </motion.div>
          </div>
          <motion.div variants={fadeInUp}>
            <label className="block text-xs font-medium text-ivory/40 mb-2 uppercase tracking-wider">Party Size</label>
            <div className="flex flex-wrap gap-2">
              {partyOptions.map((n) => (
                <button key={n} type="button" onClick={() => setForm({...form, partySize: String(n)})}
                  className={'w-11 h-11 sm:w-12 sm:h-12 rounded-sm text-sm font-semibold transition-all duration-200 cursor-pointer min-h-[44px] min-w-[44px] ' +
                    (form.partySize === String(n) ? 'bg-ember text-white shadow-lg shadow-ember/25' : 'bg-ivory/5 text-ivory/40 border border-ivory/10 hover:border-ember/30 hover:text-ivory')}>
                  {n}
                </button>
              ))}
            </div>
            {errors.partySize && <p className="text-paprika text-xs mt-1">{errors.partySize}</p>}
          </motion.div>
          <motion.div variants={fadeInUp} className="pt-2">
            <button type="submit"
              className="w-full px-8 py-4 bg-ember text-white rounded-sm font-semibold text-sm hover:bg-ember-dark transition-all duration-300 shadow-lg shadow-ember/20 hover:shadow-xl hover:shadow-ember/30 min-h-[48px]">
              Confirm Reservation
            </button>
          </motion.div>
          <motion.p variants={fadeInUp} className="text-center text-xs text-ivory/20 mt-3">
            You will be redirected to WhatsApp to send your reservation. We will confirm within 1 hour.
          </motion.p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
