import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedMenu from './components/FeaturedMenu';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ORDER_URL } from './constants';

export default function App() {
  // Smooth scroll implementation for hash links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Why People Love Us - Features Section */}
        <section className="py-20 bg-farmhouse-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {[
                "Homemade Comfort Food",
                "Cozy Farmhouse Atmosphere",
                "Friendly Local Staff",
                "Fresh Ingredients",
                "Sweet & Savory Crepes",
                "Family-Owned Charm"
              ].map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="text-center group"
                >
                  <div className="mb-4 mx-auto w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-farmhouse-gold transition-transform group-hover:scale-110">
                    <div className="w-2 h-2 rounded-full bg-current"></div>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-farmhouse-ink/60 group-hover:text-farmhouse-ink transition-colors">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <About />
        <FeaturedMenu />
        
        {/* Subtle separator with farmhouse texture look */}
        <div className="h-24 bg-farmhouse-cream flex items-center justify-center opacity-10">
          <div className="w-full h-[1px] bg-farmhouse-ink"></div>
        </div>

        <Reviews />
        <Gallery />
        <Contact />
      </main>

      <Footer />

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-40 lg:hidden">
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          href={ORDER_URL}
          target="_blank"
          className="btn-primary w-full py-4 flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)] text-lg"
        >
          <ShoppingCart className="w-5 h-5" />
          Order Online Now
        </motion.a>
      </div>

      {/* Decorative Warm Overlay on Scroll */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/paper.png')]"></div>
    </div>
  );
}
