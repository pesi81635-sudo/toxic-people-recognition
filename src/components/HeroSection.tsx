import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  onExploreTypes: () => void;
  onStartTest: () => void;
}

const HeroSection = ({ onExploreTypes, onStartTest }: HeroSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Futuristické pozadí */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Hlavní obsah */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Glowing border container */}
          <div className={`
            relative p-8 rounded-3xl border-2 border-transparent
            bg-gradient-to-r from-purple-900/20 via-cyan-900/20 to-purple-900/20
            backdrop-blur-sm
            ${isLoaded ? 'animate-fade-in' : 'opacity-0'}
            transition-all duration-1000
          `}
          style={{
            background: `
              linear-gradient(45deg, 
                rgba(147, 51, 234, 0.1) 0%, 
                rgba(6, 182, 212, 0.1) 50%, 
                rgba(147, 51, 234, 0.1) 100%
              )
            `,
            boxShadow: `
              0 0 40px rgba(147, 51, 234, 0.3),
              0 0 80px rgba(6, 182, 212, 0.2),
              inset 0 0 40px rgba(147, 51, 234, 0.1)
            `
          }}>
            
            {/* Hlavní nadpis s neon efektem */}
            <h1 className={`
              text-5xl md:text-7xl font-black mb-8 leading-tight
              bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400
              bg-clip-text text-transparent
              ${isLoaded ? 'animate-slide-up' : 'translate-y-10 opacity-0'}
              transition-all duration-1000 delay-300
            `}
            style={{
              textShadow: `
                0 0 20px rgba(6, 182, 212, 0.5),
                0 0 40px rgba(147, 51, 234, 0.3),
                0 0 60px rgba(6, 182, 212, 0.2)
              `
            }}>
              ROZPOZNEJ NEBEZPEČNÉ OSOBNOSTI
            </h1>

            {/* Podnadpis */}
            <p className={`
              text-xl md:text-2xl text-cyan-100 mb-12 leading-relaxed max-w-4xl mx-auto
              ${isLoaded ? 'animate-slide-up' : 'translate-y-10 opacity-0'}
              transition-all duration-1000 delay-500
            `}>
              <span className="text-cyan-300 font-semibold">AI-Powered</span> průvodce, který ti pomůže 
              identifikovat a chránit se před toxickými osobnostmi ve tvém okolí
            </p>
            
            {/* Futuristická tlačítka */}
            <div className={`
              flex flex-col sm:flex-row gap-6 justify-center mb-12
              ${isLoaded ? 'animate-slide-up' : 'translate-y-10 opacity-0'}
              transition-all duration-1000 delay-700
            `}>
              <Button 
                onClick={onExploreTypes}
                className="
                  relative px-8 py-4 text-lg font-bold
                  bg-gradient-to-r from-cyan-500 to-purple-600
                  hover:from-cyan-400 hover:to-purple-500
                  border-2 border-cyan-400/50
                  rounded-2xl shadow-2xl
                  transform hover:scale-105 transition-all duration-300
                  group overflow-hidden
                "
                style={{
                  boxShadow: `
                    0 0 20px rgba(6, 182, 212, 0.4),
                    0 0 40px rgba(147, 51, 234, 0.2)
                  `
                }}
              >
                <span className="relative z-10 text-white">
                  🔍 PROZKOUMAT 4 TYPY
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
              
              <Button 
                onClick={onStartTest}
                variant="outline"
                className="
                  relative px-8 py-4 text-lg font-bold
                  border-2 border-purple-400/50
                  bg-transparent hover:bg-purple-900/20
                  text-purple-300 hover:text-purple-200
                  rounded-2xl shadow-2xl
                  transform hover:scale-105 transition-all duration-300
                  group overflow-hidden
                "
                style={{
                  boxShadow: `
                    0 0 20px rgba(147, 51, 234, 0.3),
                    0 0 40px rgba(147, 51, 234, 0.1)
                  `
                }}
              >
                <span className="relative z-10">
                  ⚡ ZAČÍT AI TEST
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            </div>
            
            {/* Futuristické upozornění */}
            <div className={`
              bg-gradient-to-r from-red-900/30 via-orange-900/30 to-red-900/30
              p-6 rounded-2xl border border-red-400/30
              backdrop-blur-sm
              ${isLoaded ? 'animate-slide-up' : 'translate-y-10 opacity-0'}
              transition-all duration-1000 delay-900
            `}
            style={{
              boxShadow: `
                0 0 30px rgba(239, 68, 68, 0.2),
                inset 0 0 20px rgba(239, 68, 68, 0.1)
              `
            }}>
              <h2 className="text-2xl font-bold text-red-300 mb-4 flex items-center justify-center">
                <span className="mr-2">⚠️</span>
                DŮLEŽITÉ UPOZORNĚNÍ
                <span className="ml-2">⚠️</span>
              </h2>
              <p className="text-lg text-red-100 leading-relaxed">
                Každý se ve svém životě setká s více či méně nebezpečnými osobnostmi – v rodině, 
                zaměstnání, partnerství. <span className="text-red-300 font-semibold">AI analýza</span> ti pomůže 
                závadné chování rozpoznat a nastavit hranice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;