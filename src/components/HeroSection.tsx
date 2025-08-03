import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onExploreTypes: () => void;
  onStartTest: () => void;
}

const HeroSection = ({ onExploreTypes, onStartTest }: HeroSectionProps) => {
  return (
    <div className="bg-gradient-to-b from-background to-accent/20 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Rozpoznej nebezpečné osobnosti
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
          Praktický průvodce, který ti pomůže identifikovat a chránit se před toxickými osobnostmi ve tvém okolí.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            variant="default" 
            size="lg"
            onClick={onExploreTypes}
            className="text-lg"
          >
            Prozkoumat 4 typy
          </Button>
          <Button 
            variant="secondary" 
            size="lg"
            onClick={onStartTest}
            className="text-lg"
          >
            Začít test zkoumané osobnosti
          </Button>
        </div>
        
        <div className="bg-background p-4 rounded-md border border-border max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Důležité upozornění
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Každý se ve svém životě setká s více či méně nebezpečnými osobnostmi – v rodině, 
            zaměstnání, partnerství. Nemusí se rovnou jednat o masové vrahy, ale je dobré 
            závadné chování rozpoznat a nastavit hranice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;