import { motion } from 'framer-motion';
import { services } from '../data/content';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-slate-50 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-brand-600 font-bold tracking-widest uppercase text-xs mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Comprehensive Dental Care</h3>
            <p className="text-slate-600 text-lg md:text-xl font-medium">
              From routine cleanings to advanced restorative procedures, we offer everything you need for a healthy, confident smile under one roof.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-10 shadow-sm border-2 border-transparent hover:border-brand-100 hover:shadow-premium-hover transition-all duration-500 group cursor-pointer relative overflow-hidden"
            >
              {/* Subtle gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-600 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-sm">
                  <service.icon size={32} className="text-brand-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="inline-flex items-center text-brand-600 font-bold group-hover:text-brand-700 transition-colors">
                  Learn more 
                  <span className="w-8 h-8 rounded-full bg-brand-50 ml-3 flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
