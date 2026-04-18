import { Phone, Calendar } from 'lucide-react';

export default function MobileBottomCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-t border-slate-200/50 shadow-[0_-20px_40px_-10px_rgba(0,0,0,0.1)] pb-safe">
      <div className="flex p-3 gap-3">
        <a 
          href="tel:+1234567890" 
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-900 py-3 rounded-2xl transition-colors font-bold text-[13px] border border-slate-200"
        >
          <Phone size={18} className="text-slate-700" />
          Call Now
        </a>
        <button 
          className="flex-[1.5] flex flex-col items-center justify-center gap-1 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-2xl transition-all shadow-md font-bold text-[13px] border border-brand-500 relative overflow-hidden group"
        >
          <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out skew-x-[30deg]"></span>
          <Calendar size={18} />
          Book Visit
        </button>
      </div>
    </div>
  );
}
