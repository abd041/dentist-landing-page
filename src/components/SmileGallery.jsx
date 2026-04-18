import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MoveHorizontal } from 'lucide-react';

export default function SmileGallery() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current || !isDragging) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e) => handleMove(e.clientX);
  const handleTouchMove = (e) => handleMove(e.touches[0].clientX);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', () => setIsDragging(false));
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', () => setIsDragging(false));
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', () => setIsDragging(false));
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', () => setIsDragging(false));
    };
  }, [isDragging]);

  return (
    <section className="py-24 lg:py-32 bg-slate-900 text-white relative overflow-hidden">
      {/* Premium Dark Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-brand-900/40 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-brand-400 font-bold tracking-widest uppercase text-xs mb-4">Real Results</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">Experience the Difference</h3>
            <p className="text-slate-300 text-lg md:text-xl font-medium">
              Drag the slider below to see the stunning transformation. We combine artistry and advanced science to give you the perfect smile.
            </p>
          </motion.div>
        </div>

        {/* Interactive Comparison Slider */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div 
            ref={containerRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-[2rem] overflow-hidden cursor-ew-resize select-none shadow-2xl ring-1 ring-white/10"
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              handleMove(e.touches[0].clientX);
            }}
          >
            {/* After Image (Background) */}
            <img 
              src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="After porcelain veneers" 
              className="absolute inset-0 w-full h-full object-cover"
              draggable="false"
            />
            
            {/* Before Image (Clipped) */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1590625691090-e2cb76461c37?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Before treatment" 
                className="absolute inset-0 w-full h-full object-cover"
                draggable="false"
              />
            </div>

            {/* Labels */}
            <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold border border-white/10 shadow-lg">Before</div>
            <div className="absolute top-6 right-6 bg-brand-600/80 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold border border-brand-400/30 shadow-lg">After</div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-brand-600 transition-transform duration-200 hover:scale-110 border-4 border-slate-100">
                <MoveHorizontal size={24} />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-20 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-brand-500 rounded-full blur-[80px] opacity-40 z-0 pointer-events-none"></div>
          <button className="relative z-10 bg-brand-500 hover:bg-brand-400 text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-[0_0_40px_rgba(20,184,166,0.4)] hover:shadow-[0_0_60px_rgba(20,184,166,0.6)] hover:-translate-y-1 flex items-center justify-center gap-2 mx-auto border border-brand-400/50">
            <Sparkles size={20} />
            Start Your Transformation
          </button>
        </div>
      </div>
    </section>
  );
}
