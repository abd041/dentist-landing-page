import { insuranceProviders } from '../data/content';
import { motion } from 'framer-motion';

export default function Insurance() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-brand-50/50 blur-[100px] -z-10 rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">We Proudly Accept Most Major Insurance Plans</h3>
        <p className="text-slate-500 mb-12 font-medium">In-network with top providers to ensure you get the maximum coverage.</p>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 items-center">
          {insuranceProviders.map((provider, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white px-8 py-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-brand-200 transition-all duration-300 cursor-pointer min-w-[180px]"
            >
              <div className="text-lg font-bold text-slate-400 hover:text-brand-600 transition-colors duration-300">
                {provider}
              </div>
            </motion.div>
          ))}
        </div>
        
        <p className="mt-12 text-sm text-slate-500 font-medium bg-white inline-block px-6 py-2 rounded-full border border-slate-100 shadow-sm">
          Don't see your provider? <a href="tel:+15551234567" className="text-brand-600 font-bold hover:underline">Give us a call</a>. We also offer flexible in-house payment plans.
        </p>
      </div>
    </section>
  );
}
