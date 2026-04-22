import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative text-white py-[100px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-purple-500 opacity-90" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="max-w-[550px]">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-4 leading-tight">
              Care for Everyone, Support
              <br />
              for All
            </h1>
            <p className="mb-6 text-sm opacity-90 leading-relaxed max-w-[520px]">
              NDIS Insurance scheme provides comprehensive healthcare services with specialized support for people with disabilities and their families.
            </p>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-teal-400 text-black px-6 py-2.5 rounded-full font-semibold hover:bg-teal-300 transition-colors"
              >
                <Calendar className="w-5 h-5" />
                Book an Appointment
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 px-6 py-2.5 rounded-full font-semibold hover:bg-white/90 transition-colors"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
        <div />
      </div>
    </section>
  );
}
