import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { MENU_ITEMS, ORDER_URL } from '../constants';

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-24 bg-farmhouse-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-subtitle">Freshly Made</span>
          <h2 className="section-title text-5xl md:text-6xl mb-6">Our Menu Favorites</h2>
          <p className="text-farmhouse-ink/60 max-w-2xl mx-auto text-lg italic">
            "Everything is made from scratch with local ingredients whenever possible."
          </p>
        </div>

        <div className="grid gap-20">
          {MENU_ITEMS.map((section, sectionIdx) => (
            <div key={section.category}>
              <h3 className="serif text-3xl mb-8 flex items-center gap-4">
                <span className="h-[1px] flex-grow bg-farmhouse-ink/10"></span>
                {section.category}
                <span className="h-[1px] flex-grow bg-farmhouse-ink/10"></span>
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                {section.items.map((item, itemIdx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: itemIdx * 0.1 }}
                    className="group bg-white rounded-3xl p-4 flex gap-4 sm:gap-6 items-center shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative"
                  >
                    <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 overflow-hidden rounded-2xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow pr-4">
                      <div className="flex justify-between items-start mb-2 group-hover:translate-x-1 transition-transform">
                        <h4 className="font-bold text-farmhouse-ink text-lg">{item.name}</h4>
                        <span className="text-farmhouse-sage font-serif italic font-medium">{item.price}</span>
                      </div>
                      <p className="text-sm text-farmhouse-ink/50 leading-relaxed mb-3">
                        {item.description}
                      </p>
                      <a
                        href={ORDER_URL}
                        target="_blank"
                        className="text-xs uppercase tracking-widest font-bold text-farmhouse-ink hover:text-farmhouse-sage flex items-center gap-1.5 transition-colors"
                      >
                        Order Now <ShoppingCart className="w-3 h-3" />
                      </a>
                    </div>
                    
                    {/* Decorative gold highlight on hover */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-farmhouse-gold/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a
            href={ORDER_URL}
            target="_blank"
            className="btn-secondary px-12 py-4"
          >
            View Full Digital Menu
          </a>
        </div>
      </div>
    </section>
  );
}
