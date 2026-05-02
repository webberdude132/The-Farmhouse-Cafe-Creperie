import { motion } from 'motion/react';
import { Heart, Home, Users } from 'lucide-react';

export default function About() {
  const features = [
    { icon: <Home className="w-6 h-6" />, title: "Charming Atmosphere", text: "Located in a beautifully converted farmhouse that captures the essence of classic Maryland charm." },
    { icon: <Users className="w-6 h-6" />, title: "Family Owned", text: "Proudly owned and operated by a local family dedicated to southern hospitality and fresh food." },
    { icon: <Heart className="w-6 h-6" />, title: "Homemade with Care", text: "From our scratch-made crepe batter to our signature pancakes, everything is prepared with fresh ingredients." }
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:grid md:grid-cols-2 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-0"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-farmhouse-sage/10 rounded-[3rem] transform rotate-3 transition-transform group-hover:rotate-1"></div>
            <img
              src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800&auto=format&fit=crop"
              alt="Inside the cozy farmhouse"
              className="relative rounded-[2.5rem] w-full h-[500px] object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">Our Story</span>
          <h2 className="section-title">A Hidden Local Gem in La Plata</h2>
          <p className="text-lg text-farmhouse-ink/70 mb-8 leading-relaxed">
            The Farmhouse Cafe & Creperie isn't just a restaurant; it's a labor of love. We converted this historic space to share our passion for fresh, homemade comfort food with our neighbors in Southern Maryland.
          </p>
          <p className="text-lg text-farmhouse-ink/70 mb-10 leading-relaxed">
            Whether you're stopping by for a quiet morning coffee or a big weekend brunch with the family, we treat everyone like they're sitting at our own kitchen table.
          </p>

          <div className="grid gap-8">
            {features.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-farmhouse-cream rounded-2xl flex items-center justify-center text-farmhouse-sage">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-farmhouse-ink mb-1">{item.title}</h4>
                  <p className="text-sm text-farmhouse-ink/60">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
