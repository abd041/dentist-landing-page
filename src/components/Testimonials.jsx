import { motion } from 'framer-motion';
import { testimonials } from '../data/content';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-1/2 bg-white -z-10 rounded-b-[4rem]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-gold-400/10 rounded-full blur-2xl -z-10"></div>
          <h2 className="text-brand-600 font-bold tracking-widest uppercase text-xs mb-4">Patient Stories</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Don't Just Take Our Word For It</h3>
          
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-100 mt-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
            <div className="w-px h-5 bg-slate-200"></div>
            <div className="flex text-gold-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-gold-400" />
              ))}
            </div>
            <span className="font-extrabold text-slate-800">4.9/5 Average</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100/80 flex flex-col h-full relative group hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-8 right-8 text-8xl font-serif text-slate-50 leading-none group-hover:text-brand-50 transition-colors duration-500 pointer-events-none select-none">"</div>
              
              <div className="flex text-gold-400 mb-8 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-gold-400 drop-shadow-sm" />
                ))}
              </div>
              
              <p className="text-slate-600 text-lg leading-relaxed mb-10 flex-grow italic relative z-10 font-medium">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto relative z-10 pt-6 border-t border-slate-50">
                <div className="relative">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-14 h-14 rounded-full object-cover shadow-sm ring-2 ring-white"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-3 h-3" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500 font-medium">Verified Patient</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
