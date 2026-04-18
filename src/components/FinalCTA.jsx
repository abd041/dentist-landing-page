import { motion } from 'framer-motion';
import { Phone, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-slate-900 border-t border-slate-800">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-brand-900/80 to-slate-900"></div>
      
      {/* Glowing orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-500 rounded-full blur-[120px] opacity-30 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px] opacity-20 -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-dark p-10 md:p-16 rounded-[3rem]"
        >
          <div className="inline-flex items-center gap-2 bg-brand-500/20 text-brand-300 px-4 py-2 rounded-full text-sm font-bold border border-brand-400/30 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(20,184,166,0.3)]">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
            Limited Same-Day Appointments Available
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Ready to Get Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-blue-300">Best Smile?</span>
          </h2>
          <p className="text-slate-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">
            Join thousands of happy patients in Dallas. Schedule your appointment today and experience pain-free, premium dental care.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
            <button className="bg-white text-slate-900 hover:bg-slate-50 px-10 py-5 rounded-full text-lg font-bold transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] hover:-translate-y-1 flex items-center justify-center gap-3 relative overflow-hidden group">
              <span className="absolute inset-0 w-full h-full bg-slate-200/50 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out skew-x-[30deg]"></span>
              <Calendar size={22} className="text-brand-600" />
              <span>Book Appointment</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-transparent text-white hover:bg-white/10 border-2 border-white/20 px-10 py-5 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-3">
              <Phone size={22} />
              Call (555) 123-4567
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-400 text-sm font-medium">
            <ShieldCheck size={16} className="text-brand-400" />
            <p>Trusted by 500+ patients across Dallas</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
