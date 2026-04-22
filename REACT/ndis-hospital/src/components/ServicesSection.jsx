import { motion } from 'framer-motion';
import { Stethoscope, HeartPulse, Brain, Activity, ShieldCheck, Ambulance, ArrowRight } from 'lucide-react';
import { services } from '../data/services';

const iconMap = {
  Stethoscope,
  HeartPulse,
  Brain,
  Activity,
  ShieldCheck,
  Ambulance,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-[80px] bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-center text-2xl font-semibold mb-2">Our Medical Services</h2>
          <p className="text-center text-sm mb-0 text-gray-600">Comprehensive healthcare services tailored for NDIS participants across Victoria, Australia</p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow overflow-hidden text-center h-full"
              >
                <div className="bg-gradient-to-r from-purple-600 to-teal-400 h-3" />
                <div className="p-6 flex flex-col h-full">
                  <div className="mb-4 flex items-center justify-center">
                    <IconComponent className="w-7 h-7 text-purple-700" />
                  </div>
                  <h3 className="font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm mb-3 text-gray-600 flex-1">{service.description}</p>
                  <button className="text-blue-600 text-sm inline-flex items-center justify-center gap-2">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
