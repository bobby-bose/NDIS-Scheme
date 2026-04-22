import { motion } from 'framer-motion';
import { Calendar, Hospital, Accessibility, Phone, ArrowRight } from 'lucide-react';
import { quickLinks } from '../data/quickLinks';

const iconMap = {
  Calendar,
  Hospital,
  Accessibility,
  Phone,
};

export default function QuickLinksSection() {
  return (
    <section className="py-[80px] bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-center text-2xl font-semibold mb-10">Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => {
            const IconComponent = iconMap[link.icon];
            return (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-xl shadow overflow-hidden text-center h-full flex flex-col"
              >
                <div className="bg-gradient-to-r from-purple-600 to-teal-400 h-3" />
                <div className="p-6 flex flex-col h-full">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="bg-purple-50 w-14 h-14 rounded-xl flex items-center justify-center">
                      <IconComponent className="w-7 h-7 text-purple-700" />
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">{link.title}</h3>
                  <p className="text-sm mb-3 text-gray-600 flex-1">{link.description}</p>
                  <button className="text-blue-600 text-sm inline-flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                  {link.buttonText}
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
