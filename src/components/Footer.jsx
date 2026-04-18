import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-24 md:pb-10 relative overflow-hidden">
      {/* Decorative top line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          
          {/* Brand & About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-600/30">
                <span className="text-white font-black text-2xl leading-none">D</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                Dallas<span className="text-brand-400">Dental</span>
              </span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm font-medium pr-4">
              Premium, pain-free dental care for the entire family. We combine advanced technology with a compassionate approach to give you the smile you deserve.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white hover:border-brand-500 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(20,184,166,0.4)]">
                <FacebookIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white hover:border-brand-500 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(20,184,166,0.4)]">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white hover:border-brand-500 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(20,184,166,0.4)]">
                <TwitterIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#services" className="hover:text-brand-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>Our Services</a></li>
              <li><a href="#about" className="hover:text-brand-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>About Us</a></li>
              <li><a href="#reviews" className="hover:text-brand-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>Patient Reviews</a></li>
              <li><a href="#faq" className="hover:text-brand-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>FAQ</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-5 text-sm font-medium">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-brand-400" />
                </div>
                <span className="leading-relaxed">1234 Smile Avenue, Suite 100<br />Dallas, TX 75201</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Phone size={14} className="text-brand-400" />
                </div>
                <a href="tel:+15551234567" className="hover:text-white transition-colors">(555) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Mail size={14} className="text-brand-400" />
                </div>
                <a href="mailto:hello@dallasdental.com" className="hover:text-white transition-colors">hello@dallasdental.com</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Office Hours</h4>
            <ul className="space-y-4 text-sm font-medium bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <li className="flex justify-between border-b border-slate-800 pb-3">
                <span>Mon - Fri</span>
                <span className="text-white">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-3">
                <span>Saturday</span>
                <span className="text-white">9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between text-brand-400">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
            <div className="mt-5 flex items-start gap-3 text-xs text-slate-400 bg-brand-900/20 p-4 rounded-xl border border-brand-500/20">
              <Clock size={16} className="mt-0.5 shrink-0 text-brand-400" />
              <p className="leading-relaxed">24/7 Emergency appointments available for registered patients.</p>
            </div>
          </div>
          
        </div>
        
        <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dallas Dental. All rights reserved.</p>
          <p>Designed for premium healthcare.</p>
        </div>
      </div>
    </footer>
  );
}
