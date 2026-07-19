import { useState } from "react";
import { ArchitectureCanvas } from "./components/ArchitectureCanvas/ArchitectureCanvas";
import { Header } from "./components/Header/Header";
import { InsightsPanel } from "./components/InsightsPanel/InsightsPanel";
import { PromptPanel } from "./components/PromptPanel/PromptPanel";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { MOCK_ARCHITECTURE } from "./data/mockArchitecture";
import type { AwsServiceId } from "./types/architecture";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [selectedService, setSelectedService] = useState<AwsServiceId | null>(null);

  const handleGenerate = () => {
    if (isGenerating) {
      return;
    }

    setIsGenerating(true);

    window.setTimeout(() => {
      setIsGenerated(true);
      setIsGenerating(false);
    }, 900);
  };

  return (
    <div className="dashboard">
      <Header />

      <div className="dashboard__body">
        <Sidebar
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />

        <main className="dashboard__main">
          <PromptPanel
            prompt={prompt}
            isGenerating={isGenerating}
            onPromptChange={setPrompt}
            onGenerate={handleGenerate}
          />
          <ArchitectureCanvas
            architecture={MOCK_ARCHITECTURE}
            isPreview={!isGenerated}
            isGenerated={isGenerated}
          />
        </main>

        <InsightsPanel architecture={MOCK_ARCHITECTURE} isGenerated={isGenerated} />
      </div>
    </div>
  );
}

export default App;
