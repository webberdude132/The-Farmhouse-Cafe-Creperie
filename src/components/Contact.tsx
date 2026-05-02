import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Car } from 'lucide-react';
import { ORDER_URL } from '../constants';

export default function Contact() {
  const contactInfo = [
    { icon: <MapPin className="w-5 h-5" />, title: "Visit Us", text: "5695 Washington Ave, La Plata, MD 20646" },
    { icon: <Phone className="w-5 h-5" />, title: "Call Us", text: "(301) 392-5695" },
    { icon: <Clock className="w-5 h-5" />, title: "Kitchen Hours", text: "Tue - Sun: 8:00 AM - 2:00 PM" },
    { icon: <Car className="w-5 h-5" />, title: "Parking", text: "Free on-site farmhouse parking available" },
  ];

  return (
    <section id="contact" className="py-24 bg-farmhouse-cream relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-farmhouse-sage/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-subtitle">Join Us Today</span>
            <h2 className="section-title text-5xl mb-8">Plan Your Visit</h2>
            <p className="text-lg text-farmhouse-ink/60 mb-12 leading-relaxed">
              We're located in the heart of La Plata, Maryland. Our converted farmhouse restaurant is the perfect place for a cozy brunch, a business meeting, or a family celebration.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white shadow-sm rounded-xl flex items-center justify-center text-farmhouse-sage">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-farmhouse-ink text-sm uppercase tracking-wider mb-1">{info.title}</h4>
                    <p className="text-farmhouse-ink/70 leading-relaxed font-medium">{info.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={ORDER_URL}
                target="_blank"
                className="btn-primary flex items-center justify-center gap-2"
              >
                Order Online Now
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=5695+Washington+Ave,+La+Plata,+MD+20646"
                target="_blank"
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[450px] bg-white p-4 rounded-[2.5rem] shadow-xl overflow-hidden relative"
          >
            {/* Embedded Google Map - Using a high-quality stylized placeholder if real iframe is too large, but usually iframe is fine */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3119.5385750170562!2d-76.99268752349318!3d38.53323046755106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b703e304609b53%3A0xc07ce802ce5f3f00!2s5695%20Washington%20Ave%2C%20La%20Plata%2C%20MD%2020646!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '1.5rem' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
