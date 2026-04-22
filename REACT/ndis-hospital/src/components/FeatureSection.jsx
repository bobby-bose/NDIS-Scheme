import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FeatureSection() {
  return (
    <section id="about" className="py-[80px] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-[550px]"
        >
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Welcome to NDIS Insurance scheme
          </h2>
          <p className="mb-3 text-sm text-gray-600 leading-relaxed">
            We are a leading NDIS registered healthcare provider in Melbourne, Victoria, offering accessible hospital and disability support services across Australia.
          </p>
          <p className="mb-4 text-sm text-gray-600 leading-relaxed">
            Our team specializes in delivering personalized care plans under the National Disability Insurance Scheme (NDIS), ensuring every patient receives high-quality medical treatment and support.
          </p>
          <a
            href="#services"
            className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-700 transition-colors"
          >
            Explore Our Services
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        <div>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&auto=format&fit=crop&q=80"
                alt="NDIS Healthcare Melbourne Victoria"
                className="rounded-xl w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
