import { Star, ShieldCheck, Clock, Users } from 'lucide-react';

export default function TrustBar() {
  const trustItems = [
    {
      icon: <Users size={28} className="text-brand-600" />,
      title: '500+ Happy Patients',
      subtitle: 'In the Dallas area',
      color: 'bg-teal-50',
    },
    {
      icon: <Star size={28} className="text-gold-500" />,
      title: '15+ Years Experience',
      subtitle: 'Trusted dental care',
      color: 'bg-amber-50',
    },
    {
      icon: <ShieldCheck size={28} className="text-blue-600" />,
      title: 'Most Insurance',
      subtitle: 'In-network providers',
      color: 'bg-blue-50',
    },
    {
      icon: <Clock size={28} className="text-rose-500" />,
      title: 'Emergency Visits',
      subtitle: 'Same-day available',
      color: 'bg-rose-50',
    },
  ];

  return (
    <section className="bg-slate-50 py-12 relative z-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {trustItems.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group border border-slate-100"
            >
              <div className={`w-16 h-16 rounded-full ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                {item.icon}
              </div>
              <h3 className="text-slate-900 font-bold text-sm lg:text-base leading-tight mb-1">{item.title}</h3>
              <p className="text-slate-500 text-xs lg:text-sm font-medium">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
