import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface TypesProps {
  onBack: () => void;
}

const Types = ({ onBack }: TypesProps) => {
  const types = [
    {
      title: "Narcis",
      emoji: "👑",
      description: "Osoba s nadměrnou sebedůležitostí, která potřebuje neustálé obdivování a má málo empatie.",
      signs: [
        "Neustále mluví o sobě",
        "Nedokáže přijmout kritiku",
        "Využívá ostatní pro své cíle",
        "Má pocit výjimečnosti"
      ]
    },
    {
      title: "Manipulátor",
      emoji: "🎭",
      description: "Zkušeně ovládá druhé lidi pomocí emocí, strachu nebo viny k dosažení svých cílů.",
      signs: [
        "Znepokojující střídání náklonnosti a chladnosti",
        "Využívá pocity viny",
        "Izoluje tě od přátel",
        "Překrucuje fakta ve svůj prospěch"
      ]
    },
    {
      title: "Agresivní typ",
      emoji: "⚡",
      description: "Má sklony k násilí, výbuchům vzteku a nezvládá své emoce v konfliktních situacích.",
      signs: [
        "Rychlé výbuchy vzteku",
        "Vyhrožování nebo zastrašování",
        "Ničení věcí při hádce",
        "Obviňuje ostatní za své problémy"
      ]
    },
    {
      title: "Psychopat",
      emoji: "🎪",
      description: "Osoba bez empatie a výčitek svědomí, která dokáže být velmi šarmantní a přesvědčivá.",
      signs: [
        "Nedostatek empatie",
        "Lže bez váhání",
        "Žádné výčitky svědomí",
        "Povrchní šarm a charisma"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2" />
            Zpět na hlavní stránku
          </Button>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            4 typy nebezpečných osobností
          </h1>
          <p className="text-xl text-muted-foreground">
            Poznávací znaky, které ti pomohou rozpoznat problematické chování
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {types.map((type, index) => (
            <div key={index} className="bg-card p-8 rounded-2xl shadow-card border hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mr-4">
                  <span className="text-3xl">{type.emoji}</span>
                </div>
                <h2 className="text-2xl font-bold text-card-foreground">{type.title}</h2>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {type.description}
              </p>
              
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-3">
                  Varovné signály:
                </h3>
                <ul className="space-y-2">
                  {type.signs.map((sign, signIndex) => (
                    <li key={signIndex} className="flex items-start">
                      <span className="text-primary mr-2 mt-1">•</span>
                      <span className="text-muted-foreground">{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-accent/30 p-8 rounded-2xl text-center">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Pamatuj si
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Jedna vlastnost ještě nedělá člověka nebezpečným. Pozor na kombinaci více signálů 
            a důvěřuj svému instinktu. Pokud se cítíš nepohodlně, je to často oprávněné.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Types;