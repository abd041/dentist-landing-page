import { motion } from 'framer-motion';
import { benefits } from '../data/content';
import { CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="py-24 lg:py-32 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/80 -z-10 rounded-l-[4rem] hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-premium relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Friendly dentist with patient" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Premium Decorative elements */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-brand-100 rounded-full blur-[80px] -z-10 opacity-70"></div>
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-blue-100 rounded-full blur-[80px] -z-10 opacity-70"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bottom-10 -right-4 sm:-right-10 glass p-5 rounded-2xl shadow-xl z-20 hidden sm:flex items-center gap-4"
            >
              <div className="text-4xl font-black text-brand-600">15+</div>
              <div className="text-sm font-bold text-slate-800 leading-tight">Years of<br/>Excellence</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-brand-600 font-bold tracking-widest uppercase text-xs mb-4">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">Modern Dentistry with a Personal Touch</h3>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">
              We believe that visiting the dentist shouldn't be stressful. Our team is dedicated to providing a comfortable, welcoming environment where you feel heard and respected. We use the latest technology to ensure accurate diagnoses and pain-free treatments.
            </p>
            
            <motion.ul 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6 mb-12"
            >
              {benefits.map((benefit, index) => (
                <motion.li key={index} variants={itemVariants} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center shrink-0 shadow-sm border border-brand-100/50">
                    <CheckCircle2 className="text-brand-500" size={20} />
                  </div>
                  <span className="text-slate-800 font-bold text-lg">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>

            <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Meet Our Team
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
