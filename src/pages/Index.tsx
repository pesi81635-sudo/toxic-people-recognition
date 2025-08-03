import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import FooterSection from "@/components/FooterSection";
import Types from "./Types";
import Test from "./Test";
import PersonalityTypeSelection from "./PersonalityTypeSelection";

type View = "home" | "types" | "personalitySelection" | "test";

const Index = () => {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedPersonalityType, setSelectedPersonalityType] = useState<string | null>(null);

  if (currentView === "types") {
    return <Types onBack={() => setCurrentView("home")} />;
  }

  if (currentView === "personalitySelection") {
    return (
      <PersonalityTypeSelection 
        onBack={() => setCurrentView("home")} 
        onSelectType={(typeId) => {
          setSelectedPersonalityType(typeId);
          setCurrentView("test");
        }}
      />
    );
  }

  if (currentView === "test") {
    return (
      <Test 
        onBack={() => setCurrentView("personalitySelection")} 
        personalityType={selectedPersonalityType}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <HeroSection 
        onExploreTypes={() => setCurrentView("types")}
        onStartTest={() => setCurrentView("personalitySelection")}
      />
      <FooterSection />
    </div>
  );
};

export default Index;
