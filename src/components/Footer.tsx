import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, ShoppingCart, Heart } from 'lucide-react';
import { ORDER_URL, NAVIGATION_LINKS } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-farmhouse-ink/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <a href="#home" className="serif text-3xl font-bold tracking-tight mb-6 block">
              The Farmhouse
            </a>
            <p className="text-farmhouse-ink/60 leading-relaxed mb-8 italic">
              "La Plata’s favorite cozy brunch spot for fresh crepes and homemade comfort food."
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=100092540508190"
                target="_blank"
                className="w-10 h-10 rounded-full border border-farmhouse-ink/10 flex items-center justify-center hover:bg-farmhouse-sage hover:text-white transition-all text-farmhouse-ink/60"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-farmhouse-ink/10 flex items-center justify-center hover:bg-farmhouse-sage hover:text-white transition-all text-farmhouse-ink/60"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-farmhouse-ink/10 flex items-center justify-center hover:bg-farmhouse-sage hover:text-white transition-all text-farmhouse-ink/60"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <div className="flex flex-col gap-4">
              {NAVIGATION_LINKS.map(link => (
                <a key={link.name} href={link.href} className="text-farmhouse-ink/60 hover:text-farmhouse-sage transition-colors text-sm">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Restaurant info</h4>
            <div className="flex flex-col gap-4 text-sm text-farmhouse-ink/60">
              <p>5695 Washington Ave<br />La Plata, MD 20646</p>
              <p>(301) 392-5695</p>
              <p>Tue - Sun: 8am - 2pm</p>
              <p>Mon: Closed</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Experience</h4>
            <div className="flex flex-col gap-6">
              <a
                href={ORDER_URL}
                target="_blank"
                className="btn-primary inline-flex items-center justify-center gap-2 w-full"
              >
                <ShoppingCart className="w-4 h-4" /> Order Online
              </a>
              <div className="bg-farmhouse-gold/10 p-4 rounded-2xl border border-farmhouse-gold/20">
                <p className="text-xs font-semibold text-farmhouse-wood">
                  Gift cards available for your loved ones in La Plata.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-farmhouse-ink/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-farmhouse-ink/40 uppercase tracking-widest font-semibold">
          <p>© {currentYear} The Farmhouse Cafe & Creperie. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-farmhouse-sage fill-current" /> for Southern Maryland
          </div>
          <p>La Plata, Maryland</p>
        </div>
      </div>
    </footer>
  );
}
