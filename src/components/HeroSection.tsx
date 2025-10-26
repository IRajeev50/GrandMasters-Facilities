import React, { useEffect, useRef } from 'react';
import HeroParticles from '@/components/HeroParticles';

const HeroSection = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const glowA = useRef<HTMLDivElement | null>(null);
  const glowB = useRef<HTMLDivElement | null>(null);
  const glowC = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const handle = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const tx = x * 20; // max translate px
      const ty = y * 20;
      if (glowA.current) glowA.current.style.transform = `translate(${tx}px, ${ty}px)`;
      if (glowB.current) glowB.current.style.transform = `translate(${tx * -0.6}px, ${ty * -0.6}px)`;
      if (glowC.current) glowC.current.style.transform = `translate(${tx * 0.4}px, ${ty * -0.4}px)`;
    };
    el.addEventListener('mousemove', handle);
    return () => el.removeEventListener('mousemove', handle);
  }, []);

  return (
    <div ref={rootRef} className="relative bg-gradient-to-b from-saas-black to-[#1c160c] overflow-hidden min-h-[90vh] flex items-center">
      {/* Orange glow effects with subtle parallax */}
      <div ref={glowA} className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-saas-orange opacity-10 rounded-full blur-[100px] will-change-transform"></div>
      <div ref={glowB} className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-orange-700 opacity-15 rounded-full blur-[80px] will-change-transform"></div>
      <div ref={glowC} className="absolute top-20 right-1/4 w-[250px] h-[250px] bg-orange-400 opacity-10 rounded-full blur-[70px] will-change-transform"></div>
      
      <HeroParticles />
      <div className="section-container relative z-10 text-center">
        <div className="flex flex-col items-center justify-center max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <span className="inline-block bg-saas-orange/10 text-saas-orange px-4 py-2 rounded-full text-sm font-medium mb-6 border border-saas-orange/20">
              Grand Masters Facilities
            </span>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              Reliable <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">Facility Management</span> For Your Business
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
              Integrated facility services including housekeeping, security, operations & maintenance, and staffing solutions tailored for commercial, residential, and industrial properties.
            </p>
            
            {/* Action buttons removed as requested */}
            
            <div className="mt-10 flex items-center justify-center gap-4">
              <div className="flex -space-x-3">
                <img src="/Clientele/CK birla.png"
                  className="w-10 h-10 rounded-full border-2 border-saas-black bg-white p-1 object-contain" alt="CK Birla Hospital" onError={(e)=>{(e.currentTarget as HTMLImageElement).src='/placeholder.svg'}} />
                <img src="/Clientele/healthians-logo.jpg"
                  className="w-10 h-10 rounded-full border-2 border-saas-black bg-white p-1 object-contain" alt="Healthians" onError={(e)=>{(e.currentTarget as HTMLImageElement).src='/placeholder.svg'}} />
                <img src="/Clientele/Gd Goenka.png"
                  className="w-10 h-10 rounded-full border-2 border-saas-black bg-white p-1 object-contain" alt="G.D. Goenka" onError={(e)=>{(e.currentTarget as HTMLImageElement).src='/placeholder.svg'}} />
              </div>
              <p className="text-sm text-gray-300">30+ businesses already using our services across India</p>
            </div>
          </div>
          
          <div className="mt-16 animate-fade-in" style={{animationDelay: '0.5s'}}>
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-saas-orange to-orange-700 blur-xl opacity-20 rounded-xl"></div>
              <div className="relative bg-saas-darkGray rounded-xl border border-saas-orange/20 p-2 card-shadow transform transition-all duration-500 hover:scale-[1.01] hover:shadow-orange-500/10 hover:shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=1200&h=600&q=80"
                  alt="Dashboard Preview"
                  className="rounded-lg w-full"
                />
                <div className="absolute bottom-4 left-4 bg-saas-orange/80 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm font-medium">
                  Modern Dashboard Interface
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Abstract shapes */}
      <div className="absolute bottom-10 left-10 w-20 h-20 border border-saas-orange/20 rounded-full"></div>
      <div className="absolute top-20 right-10 w-10 h-10 border border-saas-orange/20 rounded-full"></div>
      <div className="absolute top-40 left-20 w-5 h-5 bg-saas-orange/20 rounded-full"></div>
    </div>
  );
};

export default HeroSection;
