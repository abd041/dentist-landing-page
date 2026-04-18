import { motion } from 'framer-motion';
import { Star, ShieldCheck, Clock, Calendar, CheckCircle2, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Premium Background Blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-brand-100/60 rounded-full blur-[120px] opacity-70 z-0"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px] opacity-70 z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[400px] bg-emerald-50/40 rounded-[100%] blur-[100px] opacity-50 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-100/50 text-brand-800 text-sm font-semibold mb-8 shadow-sm">
              <Star size={16} className="fill-gold-400 text-gold-400 drop-shadow-sm" />
              <span>Dallas's #1 Rated Family Dental Clinic</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Premium Dental Care <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-blue-600">
                Without the Stress.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-lg font-medium">
              Experience pain-free, state-of-the-art dentistry in a relaxing luxury environment. We prioritize your comfort and deliver smiles that last a lifetime.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-premium hover:shadow-premium-hover hover:-translate-y-1 w-full sm:w-auto text-center flex items-center justify-center gap-2 relative overflow-hidden group">
                <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out skew-x-[30deg]"></span>
                <Calendar size={20} />
                <span>Book Same-Day Visit</span>
              </button>
              <button className="bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-1 w-full sm:w-auto text-center flex items-center justify-center gap-2">
                <Phone size={20} className="text-brand-600" />
                <span>Call Now</span>
              </button>
            </div>
            
            {/* Inline Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-600 bg-white/50 py-3 px-1 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 size={14} className="text-green-600" />
                </div>
                <span>4.9 Google Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                  <ShieldCheck size={14} className="text-blue-600" />
                </div>
                <span>Most Insurance Accepted</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-10"
          >
            {/* Main Image Layering */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] bg-slate-200 ring-1 ring-black/5 z-10 group">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Modern dental clinic" 
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80"></div>
            </div>

            {/* Decorative back card */}
            <div className="absolute inset-0 bg-brand-600 rounded-[2.5rem] translate-x-4 translate-y-4 -z-10 opacity-20 blur-sm"></div>
            
            {/* Floating Google Rating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:-bottom-8 sm:-left-12 glass p-5 rounded-2xl shadow-xl flex items-center gap-4 z-20 w-[240px]"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-slate-800">4.9</span>
                  <div className="flex text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-gold-400" />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-4 h-4" />
                  <p className="text-xs text-slate-500 font-medium">Over 500+ Reviews</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Feature Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute top-12 -right-6 sm:top-20 sm:-right-12 glass p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs text-brand-600 font-bold uppercase tracking-wider mb-0.5">Availability</p>
                <p className="text-slate-800 font-bold leading-tight">Same-Day<br/>Appointments</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
