import { motion } from 'motion/react';
import { ArrowRight, Utensils, MapPin } from 'lucide-react';
import { ORDER_URL } from '../constants';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920&auto=format&fit=crop"
          alt="Cozy farmhouse brunch scene"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-farmhouse-ink/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-farmhouse-cream via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-farmhouse-sage/80 backdrop-blur-sm text-xs font-semibold uppercase tracking-widest mb-6">
            La Plata's Hidden Local Gem
          </span>
          <h1 className="serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6">
            La Plata’s Favorite <br />
            <span className="italic text-farmhouse-gold">Cozy Brunch Spot</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-lg leading-relaxed">
            Fresh Crepes, Homemade Breakfast, Warm Hospitality, and Farmhouse Charm. Everything made with love in our converted farmhouse.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={ORDER_URL}
              target="_blank"
              className="btn-primary bg-farmhouse-sage hover:bg-farmhouse-sage/90 text-white text-lg px-8 flex items-center justify-center gap-2 group"
            >
              Order Online
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="flex gap-4">
              <a
                href="#menu"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all rounded-full p-4 flex items-center justify-center"
                title="View Menu"
              >
                <Utensils className="w-5 h-5 text-farmhouse-gold" />
              </a>
              <a
                href="#contact"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all rounded-full p-4 flex items-center justify-center"
                title="Visit Us"
              >
                <MapPin className="w-5 h-5 text-farmhouse-gold" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hero Stats/Features Floating */}
      <div className="absolute bottom-12 left-0 right-0 z-10 hidden md:block">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-12">
            {[
              { label: 'Fresh Crepes', sub: 'Hand-flipped daily' },
              { label: 'Pancakes', sub: 'The biggest in Maryland' },
              { label: 'Hospitality', sub: 'Family-owned & friendly' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                className="flex flex-col"
              >
                <span className="serif text-xl md:text-2xl text-farmhouse-ink font-medium">{stat.label}</span>
                <span className="text-xs text-farmhouse-sage uppercase tracking-wider">{stat.sub}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
