import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '../constants';

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-subtitle">The Atmosphere</span>
          <h2 className="section-title">A Look Inside the Farmhouse</h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group cursor-pointer overflow-hidden rounded-[2.5rem]"
            >
              <img
                src={src}
                alt={`Farmhouse Gallery ${i+1}`}
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-farmhouse-ink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-medium tracking-widest uppercase text-xs border border-white/40 px-6 py-2 rounded-full backdrop-blur-sm">
                  View Large
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
