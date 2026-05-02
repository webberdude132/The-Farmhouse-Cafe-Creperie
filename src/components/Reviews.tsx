import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-farmhouse-ink overflow-hidden text-farmhouse-cream">
      <div className="max-w-7xl mx-auto px-6 relative">
        <Quote className="absolute -top-12 -left-4 w-48 h-48 text-white/5 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-farmhouse-sage font-medium uppercase tracking-widest text-sm mb-2 block">Kind Words</span>
            <h2 className="serif text-5xl md:text-6xl font-medium">Why Our Neighbors Love Us</h2>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
            <div className="flex text-farmhouse-gold tracking-tight">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-medium">4.8 Average Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[2rem] relative group hover:bg-white/10 transition-colors"
            >
              <div className="flex text-farmhouse-gold mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-lg italic text-white/80 mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full grayscale group-hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <span className="text-xs text-farmhouse-sage uppercase tracking-wider">Local Guide</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center text-white/40 text-sm"
        >
          Summarized from recent Google Maps & Facebook reviews
        </motion.div>
      </div>
    </section>
  );
}
