import { motion } from 'framer-motion';
import { fadeInUp } from '../data/motion';

function formatPrice(n) { return '₦' + n.toLocaleString(); }

const tagStyles = {
  spicy: 'bg-paprika/15 text-paprika border border-paprika/20',
  'chef-recommendation': 'bg-ember/15 text-ember-glow border border-ember/20',
  vegetarian: 'bg-teal/15 text-teal border border-teal/20',
};
const tagLabels = { spicy: 'Spicy', 'chef-recommendation': "Chef's Rec", vegetarian: 'Vegetarian' };

export default function DishCard({ dish, index = 0 }) {
  const isEven = index % 2 === 0;
  return (
    <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
      className="group relative">
      <div className={'flex flex-col sm:flex-row gap-0 bg-midnight-light border border-ivory/5 overflow-hidden transition-all duration-500 hover:border-ivory/10 hover:shadow-2xl hover:shadow-ember/5 ' +
        (isEven ? '' : 'sm:flex-row-reverse')}>
        <div className="relative h-48 sm:h-auto sm:w-2/5 overflow-hidden">
          <img src={dish.image} alt={dish.imageAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-ember/40 via-ember/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-auto sm:left-4 bg-midnight/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm border border-ivory/10">
            <span className="text-ember font-display text-lg sm:text-xl font-semibold">{formatPrice(dish.price)}</span>
          </div>
        </div>
        <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
          <h3 className="font-display text-lg sm:text-xl lg:text-2xl text-ivory font-medium leading-snug group-hover:text-ember transition-colors duration-300">
            {dish.name}
          </h3>
          <div className="editorial-rule mt-2.5 mb-2.5" />
          <p className="text-ivory/40 text-xs sm:text-sm leading-relaxed">{dish.description}</p>
          {dish.tags && dish.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {dish.tags.map((tag) => (
                <span key={tag} className={'px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm text-xs font-medium ' + (tagStyles[tag] || 'bg-ivory/5 text-ivory/50 border border-ivory/10')}>
                  {tagLabels[tag] || tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
