import { motion } from 'framer-motion';
import DishCard from './DishCard';
import { staggerContainer, fadeInUp } from '../data/motion';

export default function MenuCategory({ category }) {
  return (
    <section className="mb-20">
      {/* Category header with image band */}
      <div className="relative h-32 sm:h-44 rounded-sm overflow-hidden mb-10">
        <img src={category.imageBand} alt={category.name} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/90 via-midnight/60 to-transparent" />
        <div className="absolute inset-0 flex items-center px-8 sm:px-12">
          <div>
            <div className="editorial-rule mb-4" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory font-medium tracking-tight">
              {category.name}
            </h2>
            <p className="text-ivory/40 text-sm sm:text-base mt-2">{category.description}</p>
          </div>
        </div>
      </div>

      {/* Dish list */}
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }}
        className="space-y-4">
        {category.dishes.map((dish, i) => (
          <DishCard key={dish.id} dish={dish} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
