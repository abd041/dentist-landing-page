import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function MeetDentist() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-brand-50/50 rounded-r-[4rem] -z-10 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 md:order-1"
          >
            <h2 className="text-brand-600 font-bold tracking-widest uppercase text-xs mb-4">Meet Your Doctor</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2 tracking-tight">Dr. James Smith</h3>
            <p className="text-xl text-brand-600 font-semibold mb-8">DDS, Cosmetic Specialist</p>
            
            <div className="space-y-5 text-slate-600 text-lg leading-relaxed mb-10 font-medium">
              <p>
                Dr. Smith has been serving the Dallas community for over 15 years, specializing in cosmetic and restorative dentistry. He believes in a patient-first approach, ensuring everyone who sits in his chair feels comfortable, informed, and respected.
              </p>
              <p>
                Graduating top of his class from Baylor College of Dentistry, Dr. Smith stays at the forefront of modern dental technology to provide pain-free, efficient, and beautiful results.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 shrink-0">
                  <Award size={16} />
                </div>
                <span className="text-slate-800 font-bold text-sm">Award Winning</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <span className="text-slate-800 font-bold text-sm">ADA Member</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-slate-800 font-bold text-sm">Board Certified</span>
              </div>
            </div>

            <button className="bg-brand-600 hover:bg-brand-700 text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-premium hover:shadow-premium-hover hover:-translate-y-1">
              Schedule a Consultation
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 md:order-2 relative"
          >
            <div className="aspect-[3/4] md:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10 group">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Dr. James Smith" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80"></div>
            </div>
            
            {/* Premium Decorative Blob */}
            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-brand-100 rounded-full blur-[80px] -z-10 opacity-60"></div>
            
            {/* Glassmorphism Signature Card */}
            <div className="absolute -bottom-6 -left-6 sm:-left-12 glass p-6 rounded-3xl shadow-xl z-20 w-64 backdrop-blur-xl border border-white/60 hidden sm:block">
              <p className="font-['Brush_Script_MT',cursive] text-4xl text-brand-600 -rotate-3 mb-2 opacity-90 tracking-wider">J. Smith</p>
              <div className="w-12 h-1 bg-brand-200 rounded-full mb-3"></div>
              <p className="text-xs text-slate-800 font-bold uppercase tracking-widest">Lead Dentist & Founder</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
