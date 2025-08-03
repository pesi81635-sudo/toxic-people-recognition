import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface PersonalityType {
  id: string;
  title: string;
  description: string;
  quotes: string[];
}

const personalityTypes: PersonalityType[] = [
  {
    id: "narcistic",
    title: "Narcistická osobnost",
    description: "Grandiozita, potřeba obdivu, nedostatek empatie.",
    quotes: [
      "Takhle se mnou nemůžeš mluvit – víš, kdo jsem?",
      "Tvoje potřeby jsou druhořadé. Já jsem důležitější."
    ]
  },
  {
    id: "emotionally-unstable",
    title: "Emočně nestabilní osobnost",
    description: "Impulzivita, dramatizace, emoční výbuchy.",
    quotes: [
      "Buď se mnou naplno, nebo mě nech být.",
      "Když teď odejdeš, tak se fakt zabiju."
    ]
  },
  {
    id: "paranoid",
    title: "Paranoidní osobnost",
    description: "Podezíravost, vztahovačnost, obranné myšlení.",
    quotes: [
      "S kým sis to psal/a? Viděl/a jsem tě.",
      "To nebyla náhoda. Tohle bylo proti mně."
    ]
  },
  {
    id: "predatory",
    title: "Predátorská osobnost",
    description: "Chlad, manipulace, absence svědomí.",
    quotes: [
      "Chceš být se mnou v klidu? Tak dělej, co říkám.",
      "Tvoje slabiny? Znám je. A dokážu je využít."
    ]
  }
];

interface PersonalityTypeSelectionProps {
  onBack: () => void;
  onSelectType: (typeId: string) => void;
}

const PersonalityTypeSelection = ({ onBack, onSelectType }: PersonalityTypeSelectionProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Zpět
          </Button>
          
          <h1 className="text-4xl font-bold text-center mb-4 text-primary">
            Vyber typ osobnosti
          </h1>
          <p className="text-lg text-center text-muted-foreground max-w-2xl mx-auto">
            Vyber si typ osobnosti, kterou chceš prozkoumat a naučit se rozpoznávat její toxické chování.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {personalityTypes.map((type) => (
            <Card 
              key={type.id}
              className="hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => onSelectType(type.id)}
            >
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {type.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {type.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">Typické výroky:</h4>
                  {type.quotes.map((quote, index) => (
                    <div 
                      key={index}
                      className="p-3 bg-muted/50 rounded-lg border-l-4 border-secondary"
                    >
                      <p className="text-sm italic">"{quote}"</p>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full mt-6 group-hover:bg-primary/90 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectType(type.id);
                  }}
                >
                  Začít test této osobnosti
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PersonalityTypeSelection;