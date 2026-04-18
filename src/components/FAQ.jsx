import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '../data/content';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-600 font-bold tracking-widest uppercase text-xs mb-4">Questions?</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`border-2 rounded-[1.5rem] transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-brand-200 bg-brand-50/30 shadow-lg shadow-brand-100/50' 
                    : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-md'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex items-center justify-between w-full p-6 md:p-8 text-left focus:outline-none group"
                >
                  <span className={`font-bold text-lg md:text-xl pr-4 transition-colors ${isOpen ? 'text-brand-700' : 'text-slate-800 group-hover:text-brand-600'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-brand-100' : 'bg-slate-50 group-hover:bg-brand-50'}`}>
                    <ChevronDown 
                      className={`text-brand-600 transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`} 
                    />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-slate-600 text-lg leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6 font-medium text-lg">Still have questions about our treatments or financing?</p>
          <button className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-10 py-4 rounded-full text-base font-bold transition-all shadow-sm hover:shadow-md">
            Contact Our Support Team
          </button>
        </div>
      </div>
    </section>
  );
}
