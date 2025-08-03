import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TestProps {
  onBack: () => void;
  personalityType: string | null;
}

const Test = ({ onBack, personalityType }: TestProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [checkedItems, setCheckedItems] = useState<boolean[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [showShareForm, setShowShareForm] = useState(false);
  const [shareAge, setShareAge] = useState<string>("");
  const [shareGender, setShareGender] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasShared, setHasShared] = useState(false);
  const { toast } = useToast();

  const getStatementsForType = (type: string | null) => {
    switch (type) {
      case "narcistic":
        return [
          "Považuje se za výjimečnou osobu, kterou mohou pochopit jen jiné výjimečné osoby",
          "Očekává neustálý obdiv a pozornost od okolí",
          "Má grandiózní představy o svých schopnostech nebo úspěších",
          "Věří, že je jedinečná a superior vůči ostatním",
          "Využívá druhé pro dosažení vlastních cílů",
          "Nedokáže projevit empatii nebo porozumět pocitům druhých",
          "Často žárlí na druhé nebo věří, že druzí žárlí na ni",
          "Chová se arogantně a povýšeně",
          "Neustále potřebuje být středem pozornosti",
          "Má nerealistické očekávání od vztahů a považuje se za oprávněnou k zvláštnímu zacházení",
          "Reaguje na kritiku extrémně negativně nebo agresivně",
          "Není schopna uznat vlastní chyby a viny přenáší na druhé",
          "Často přehání své dosažené úspěchy a čeká za ně neúměrné uznání",
          "Má pocit, že si zaslouží speciální výhody a privilegia",
          "V konverzaci neustále přesměrovává pozornost na sebe",
          "Je posedlá fantasiemi o neomezeném úspěchu, kráse nebo ideální lásce",
          "Nedokáže se opravdově radovat z úspěchů druhých",
          "Vykazuje manipulativní chování k dosažení svých cílů",
          "Má tendenci idealizovat lidy, kteří jí slouží, a devalvovat ty, kteří nesplňují její očekávání",
          "Bere si zásluhy za úspěchy druhých",
          "Obvykle nemá blízké, opravdové přátele",
          "Je neschopna přijmout zodpovědnost za své činy a jejich důsledky",
          "Často lže nebo přehání, aby na sebe upoutala pozornost",
          "Je extrémně citlivá na jakoukoli formu kritiky nebo odmítnutí",
          "Chová se, jako by pravidla platila pro všechny kromě ní",
          "Má tendenci být velmi kontrolující ve vztazích"
        ];
      case "emotionally-unstable":
        return [
          "Má časté a intenzivní výbuchy vzteku nebo pláče",
          "Nálada se může změnit z extrému do extrému během několika hodin",
          "Reaguje na drobné problémy dramaticky a nepřiměřeně",
          "Má tendenci k impulzivnímu chování bez rozmyslu",
          "Často hrozí sebevraždou nebo sebepoškozenám při konfliktech",
          "Má strach z opuštění a dělá vše pro to, aby zabránila odchodu druhých",
          "Vztahy jsou intenzivní, ale nestabilní - idealizace střídá devalvaci",
          "Má pocit vnitřní prázdnoty nebo nudy",
          "Nedokáže být sama/sám - neustále potřebuje společnost",
          "Má problémy s vlastní identitou - neví, kdo vlastně je",
          "Používá manipulaci, když se cítí ohrožena",
          "Má tendenci k rizikopému chování (rychlá jízda, nezchráněný sex, hazard)",
          "Obviňuje druhé z vlastních problémů a nešťastí",
          "Má problémy s kontrolou emocí - nedokáže se uklidnit",
          "Často si vymýšlí krize nebo je dramatizuje",
          "Nedokáže přijmout odmítnutí nebo kritiku",
          "Má tendenci k paranoidním myšlenkám při stresu",
          "Vztahy vnímá v černobílých kategoriích - buď úplně dobré nebo úplně špatné",
          "Má problém s hranicemi - buď příliš blízko nebo příliš daleko",
          "Často mění názory, cíle nebo hodnoty",
          "Má tendenci k sebepoškozování nebo vyhrožování",
          "Nedokáže být v klidu - neustále potřebuje drama nebo vzrušení",
          "Má extrémní reakce na zdánlivě běžné situace",
          "Často mění práci, přátele nebo životní styl",
          "Má pocit, že je obětí okolností a že všichni jsou proti ní",
          "Nedokáže se poučit z chyb - opakuje stejné vzorce chování"
        ];
      case "paranoid":
        return [
          "Je přesvědčen, že se ho druzí pokusí využít nebo mu budou chtít nějakým způsobem ublížit",
          "Zaobírá se neopodstatněnými pochybnostmi ohledně loajality druhých",
          "Zdráhá se věřit druhým lidem, vnímá je jako podvodníky",
          "Má nepodložené obavy, že někdo zákeřně použije určité informace proti ní",
          "Vnímá ostatní jako náročné nebo ohrožující, a to i tehdy, mají-li zcela neškodné úmysly",
          "Dlouho v sobě drží křivdy a neodpouští urážky, dokonce ani po letech",
          "Velmi mu záleží na tom, jak ho vnímají ostatní",
          "Na sebenesměšné urážky reaguje hněvem. Zdá se, že si vždy najde nějaký důvod",
          "Často bez příčiny zpochybňuje věrnost životních partnerů nebo milenců",
          "Má pesimistický přístup k životu nebo věří, že je pronásledována",
          "Obvykle zpochybňuje úmysly druhých, včetně partnerů, milenců, rodinných příslušníků nebo spolupracovníků",
          "Je (bezdůvodně) podezřívavý vůči lidem, událostem, věcem nebo čemukoliv cizímu",
          "Rychle se rozčílí nebo je o něm známo, že je vznětlivý",
          "Žárlí, aniž k tomu má důvod, případně uvádí bezvýznamné důvody",
          "Nedůvěřuje lidem, zejména cizincům a příslušníkům menšin",
          "Zdá se, že v životě zažívá značnou úzkost",
          "Má potřebu být ve střehu, je tajnůstkářský, vyhýbavý a intrikánský",
          "Zdráhá se nebo není ochoten přijmout odlišné názory, okamžitě je zavrhuje",
          "Myslí si, že vtipy mají skrytý význam namířený proti ní",
          "Má nepružné myšlení a názory, tvrdohlavě se drží svých přesvědčení",
          "Zdá se, že má rozsáhlé znalosti v úzkém okruhu témat, diskutuje o tajemných informacích",
          "Myslí si, že uvažuje logicky, ale logika je často chybná nebo zkreslená",
          "Často se hádá nebo pravidelně vyprovokovává hádky",
          "Zveličuje potíže a bere si je osobně",
          "Vnímá se jako oběť více oblastí života (práce, vztahy, konspirace)",
          "Záměrně vyhledává urážky nebo křivdy a trvale se k nim vrací"
        ];
      case "predatory":
        return [
          "Přehlíží práva druhých tím, že je zneužívá nebo využívá ve svůj prospěch",
          "Je manipulativní a příliš často využívá druhé, aby pro něj něco udělali",
          "Jako dítě byl zatčen a souzen nebo mu byl vymazán záznam o trestech v mladistvém věku",
          "Je sebestředný a má pocit, že má nárok dělat si, co chce, i když tím ubližuje ostatním",
          "Hrdě se chlubí prohřešky proti zákonu nebo pravidlům",
          "Podvádí, i když to není nutné",
          "Má pocit, že se pravidly a zákony musí řídit ostatní, ale on ne",
          "Opakovaně porušuje zákony nebo slušnost",
          "Využívá slabé stránky druhých ve svůj prospěch",
          "V minulosti něco ukradl",
          "Necítí lítost a je lhostejný k utrpení druhých",
          "Vyhýbá se placení účtů v restauracích, aniž by se styděl",
          "Svádí své činy na okolnosti, rodiče nebo oběti",
          "Rád ostatním poroučí – vyžaduje kontrolu a dominanci",
          "Lidé o něm říkají, že je nemilosrdný nebo nebezpečný",
          "Falšoval šeky nebo vystavil neplatné šeky",
          "Má radost z toho, když někoho ošidí",
          "Provokuje druhé svým chováním nebo řečmi",
          "Má bujné sebevědomí, které neumí zdravě využít",
          "Nezvládá kritiku – reaguje hněvem nebo výhrůžkami",
          "Ve škole či práci šikanoval druhé",
          "Získává důvěru ostatních jen proto, aby ji mohl zneužít",
          "Zneužívá blízké, aby mu lhali nebo ho kryli",
          "Založil požár nebo úmyslně poškodil majetek",
          "Vystavuje ostatní finančním či právním rizikům",
          "Věří, že přežijí jen nejsilnější"
        ];
      default:
        return [];
    }
  };

  const statements = getStatementsForType(personalityType);

  // Inicializuj checkedItems s počáteční délkou odpovídající počtu výroků
  if (checkedItems.length === 0) {
    setCheckedItems(new Array(statements.length).fill(false));
  }

  const handleCheckboxChange = (index: number, checked: boolean) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = checked;
    setCheckedItems(newCheckedItems);
  };

  const handleEvaluateTest = () => {
    setShowResults(true);
  };

  const handleShareData = async () => {
    if (!personalityType || !shareAge || !shareGender) return;
    
    setIsSubmitting(true);
    
    try {
      const checkedCount = checkedItems.filter(item => item).length;
      const percentage = Math.round((checkedCount / statements.length) * 100);
      const results = getResults();

      const { error } = await supabase
        .from('test_results')
        .insert({
          typ_osobnosti: personalityType,
          skore: percentage,
          slovni_hodnoceni: results.level,
          vek_hodnocene_osoby: parseInt(shareAge),
          pohlavi_hodnocene_osoby: shareGender
        });

      if (error) {
        toast({
          title: "Chyba při odesílání",
          description: "Nepodařilo se odeslat data. Zkuste to prosím znovu.",
          variant: "destructive"
        });
      } else {
        setHasShared(true);
        setShowShareForm(false);
        toast({
          title: "Děkujeme!",
          description: "Děkujeme, že pomáháte vylepšovat tuto aplikaci.",
        });
      }
    } catch (error) {
      toast({
        title: "Chyba při odesílání",
        description: "Nepodařilo se odeslat data. Zkuste to prosím znovu.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getResults = () => {
    const checkedCount = checkedItems.filter(item => item).length;
    const percentage = (checkedCount / statements.length) * 100;

    if (personalityType === "emotionally-unstable") {
      if (percentage <= 28) {
        return {
          level: "Bez výrazných znaků emoční nestability",
          color: "text-green-600",
          bgColor: "bg-green-50",
          description: "Tato osoba nevykazuje závažné znaky emočně nestabilní osobnosti. Pravděpodobně není toxická, ale sleduj, zda se chování v čase nemění."
        };
      } else if (percentage <= 51) {
        return {
          level: "Výrazné znaky emoční nestability",
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          description: "Osoba má většinu znaků emočně nestabilní osobnosti a podle toho se i chová. Potřebuje odbornou pomoc. Do života okolí často vnáší nesoulad a chaos."
        };
      } else {
        return {
          level: "Vysoké riziko - emoční nestabilita",
          color: "text-red-600",
          bgColor: "bg-red-50",
          description: "Jedná se o jedince, u něhož převažují hlavní rysy emočně nestabilní osobnosti. Může být nebezpečný nejen sobě, ale i ostatním – v emoční, psychické, finanční i fyzické rovině."
        };
      }
    } else if (personalityType === "paranoid") {
      if (percentage <= 19) {
        return {
          level: "Bez výrazných znaků paranoidní osobnosti",
          color: "text-green-600",
          bgColor: "bg-green-50",
          description: "Tato osoba nevykazuje závažné znaky paranoidní osobnosti. Pravděpodobně není toxická, ale sleduj, zda se chování v čase nemění."
        };
      } else if (percentage <= 50) {
        return {
          level: "Výrazné znaky paranoidní osobnosti",
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          description: "Osoba má většinu znaků paranoidní osobnosti a podle toho se i chová. Potřebuje odbornou pomoc. Do života okolí často vnáší nesoulad a chaos."
        };
      } else {
        return {
          level: "Vysoké riziko - paranoidní osobnost",
          color: "text-red-600",
          bgColor: "bg-red-50",
          description: "Jedná se o jedince, u něhož převažují hlavní rysy paranoidní osobnosti. Může být nebezpečný jak sobě, tak ostatním – v emoční, psychické, finanční i fyzické rovině."
        };
      }
    } else if (personalityType === "predatory") {
      if (percentage <= 17) {
        return {
          level: "Bez výrazných znaků predátorské osobnosti",
          color: "text-green-600",
          bgColor: "bg-green-50",
          description: "Tato osoba nevykazuje závažné znaky predátorské osobnosti. Pravděpodobně není toxická, ale sleduj, zda se chování v čase nemění. Může být náročná, ale zpravidla není nebezpečná."
        };
      } else if (percentage <= 75) {
        return {
          level: "Výrazné znaky predátorské osobnosti",
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          description: "Osoba má většinu znaků predátora a podle toho se i chová. Buď velmi opatrný, zejména pokud s touto osobou udržuješ intimní, dlouhodobý nebo důvěrný vztah. Může ti ublížit emočně, finančně i psychicky."
        };
      } else {
        return {
          level: "Vysoké riziko - predátorská osobnost",
          color: "text-red-600",
          bgColor: "bg-red-50",
          description: "Jedná se o jedince s výraznými rysy predátorské osobnosti. Může být nebezpečný nejen sobě, ale i druhým – v emoční, psychické, finanční i fyzické rovině. Je nutné okamžitě jednat a omezit kontakt s touto osobou."
        };
      }
    } else {
      // Narcistická osobnost
      if (percentage <= 20) {
        return {
          level: "Mírné narcistické rysy",
          color: "text-green-600",
          bgColor: "bg-green-50",
          description: "Tato osoba se projevuje mírnými narcistickými rysy. Občas může svým jednáním zraňovat druhé v emoční rovině, ale většinou není nebezpečná. Je vhodné si všímat vývoje jejího chování v čase."
        };
      } else if (percentage <= 50) {
        return {
          level: "Výrazné znaky narcistické osobnosti",
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          description: "Tato osoba vykazuje výrazné znaky narcistické osobnosti a podle toho se i chová. Pro okolí může být dlouhodobě náročná a je vhodné zvažovat hranice v kontaktu s ní."
        };
      } else {
        return {
          level: "Reálné riziko",
          color: "text-red-600",
          bgColor: "bg-red-50",
          description: "Tato osoba naplňuje většinu až všechny znaky narcistické osobnosti a může představovat reálné riziko v emoční, psychické, finanční i fyzické rovině. Vážně zvaž omezení kontaktu a případně vyhledej odbornou pomoc nebo podporu."
        };
      }
    }
  };

  if (showResults) {
    const results = getResults();
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={onBack} className="mb-6">
            <ArrowLeft className="mr-2" />
            Zpět na hlavní stránku
          </Button>

          <div className="bg-card p-8 rounded-2xl shadow-card border text-center">
            <h1 className="text-3xl font-bold text-foreground mb-6">
              {personalityType === "emotionally-unstable" 
                ? "Výsledky testu emoční nestability" 
                : personalityType === "paranoid" 
                ? "Výsledky testu paranoidní osobnosti"
                : personalityType === "predatory"
                ? "Výsledky testu predátorské osobnosti"
                : "Výsledky testu narcistické osobnosti"}
            </h1>
            
            <div className={`${results.bgColor} p-6 rounded-xl mb-6`}>
              <h2 className={`text-2xl font-semibold ${results.color} mb-4`}>
                {results.level}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {results.description}
              </p>
            </div>

            {!hasShared && !showShareForm && (
              <div className="mt-6 p-4 bg-accent/10 rounded-lg border">
                <p className="text-muted-foreground mb-3">
                  Chceš anonymně sdílet výsledek testu, aby aplikace mohla lépe pomáhat ostatním?
                </p>
                <div className="flex gap-3 justify-center">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowShareForm(true)}
                  >
                    Ano, sdílet anonymně
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => setHasShared(true)}
                  >
                    Ne, děkuji
                  </Button>
                </div>
              </div>
            )}

            {showShareForm && (
              <div className="mt-6 p-6 bg-accent/10 rounded-lg border">
                <h3 className="text-lg font-semibold mb-4">Anonymní sdílení výsledku</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Věk hodnocené osoby
                    </label>
                    <Input
                      type="number"
                      value={shareAge}
                      onChange={(e) => setShareAge(e.target.value)}
                      placeholder="např. 35"
                      min="1"
                      max="120"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Pohlaví hodnocené osoby
                    </label>
                    <Select value={shareGender} onValueChange={setShareGender}>
                      <SelectTrigger>
                        <SelectValue placeholder="Vyberte pohlaví" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="žena">Žena</SelectItem>
                        <SelectItem value="muž">Muž</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-3 justify-center pt-2">
                    <Button 
                      onClick={handleShareData}
                      disabled={!shareAge || !shareGender || isSubmitting}
                    >
                      {isSubmitting ? "Odesílám..." : "Odeslat anonymně"}
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => setShowShareForm(false)}
                      disabled={isSubmitting}
                    >
                      Zrušit
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <div className="text-sm text-muted-foreground mt-6">
              <p>Tento test je pouze orientační a neslouží k diagnostice.</p>
              <p>V případě vážných problémů se obraťte na odborníka.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="mr-2" />
          Zpět na hlavní stránku
        </Button>

        <div className="bg-card p-8 rounded-2xl shadow-card border">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              {personalityType === "emotionally-unstable" 
                ? "Test emoční nestability" 
                : personalityType === "paranoid" 
                ? "Test paranoidní osobnosti"
                : personalityType === "predatory"
                ? "Test predátorské osobnosti"
                : "Test narcistické osobnosti"}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Zamysli se nad osobou, kterou chceš otestovat. Zaškrtni ta tvrzení, která se na ni podle tvého názoru hodí.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {statements.map((statement, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 rounded-lg bg-accent/20">
                <Checkbox
                  id={`statement-${index}`}
                  checked={checkedItems[index] || false}
                  onCheckedChange={(checked) => handleCheckboxChange(index, checked as boolean)}
                  className="mt-1"
                />
                <label 
                  htmlFor={`statement-${index}`}
                  className="text-sm text-foreground leading-relaxed cursor-pointer flex-1"
                >
                  {statement}
                </label>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button 
              onClick={handleEvaluateTest}
              className="px-8 py-3 text-lg"
            >
              Vyhodnotit test
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Test;