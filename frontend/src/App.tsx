import { useState } from "react";
import { ArchitectureCanvas } from "./components/ArchitectureCanvas/ArchitectureCanvas";
import { Header } from "./components/Header/Header";
import { InsightsPanel } from "./components/InsightsPanel/InsightsPanel";
import { PromptPanel } from "./components/PromptPanel/PromptPanel";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { MOCK_ARCHITECTURE } from "./data/mockArchitecture";
import type { AwsServiceId, MockArchitecture, GeminiResponse } from "./types/architecture";
import "./App.css";

// Helper to get accent color for AWS service
function getServiceAccent(serviceName: string): string {
  const accents: Record<string, string> = {
    EC2: "#ff9900",
    S3: "#569a31",
    RDS: "#3b48cc",
    DynamoDB: "#4053d6",
    Lambda: "#ff9900",
    VPC: "#8c4fff",
    CloudFront: "#8c4fff",
    "Amazon EC2": "#ff9900",
    "Amazon S3": "#569a31",
    "Amazon RDS": "#3b48cc",
    "Amazon DynamoDB": "#4053d6",
    "AWS Lambda": "#ff9900",
    "Amazon VPC": "#8c4fff",
    "Amazon CloudFront": "#8c4fff",
  };
  return accents[serviceName] || "#38bdf8";
}

function App() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [selectedService, setSelectedService] = useState<AwsServiceId | null>(null);
  const [currentArchitecture, setCurrentArchitecture] = useState<MockArchitecture>(MOCK_ARCHITECTURE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (isGenerating || !prompt.trim()) {
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/architecture/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server error: ${response.status}`);
      }

      const data: GeminiResponse = await response.json();

      // Convert Gemini response to MockArchitecture format
      const services = data.architecture.services || [];
      const nodes = services.map((service, index) => ({
        id: service.name.toLowerCase().replace(/\s+/g, "-"),
        label: service.name,
        service: service.category,
        role: service.reason,
        accent: getServiceAccent(service.name),
        row: Math.floor(index / 2),
        column: index % 2 === 0 ? 0 : 2,
      }));

      // Create recommended services strings
      const recommendedServices = services.map(
        (s) => `Amazon ${s.name} for ${s.reason.toLowerCase()}`
      );

      // Create mock cost breakdown (keeping existing mock costs)
      const costBreakdown = [
        { service: "EC2", amount: 25 },
        { service: "RDS", amount: 30 },
        { service: "S3", amount: 5 },
        { service: "CloudFront", amount: 10 },
      ];

      const totalCost = costBreakdown.reduce((sum, item) => sum + item.amount, 0);

      // Normalize connection IDs to match node IDs (lowercase, hyphenated)
      const normalizeId = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
      const connections = (data.architecture.connections || []).map((conn) => ({
        from: normalizeId(conn.from),
        to: normalizeId(conn.to),
      }));

      const generatedArchitecture: MockArchitecture = {
        nodes,
        connections,
        recommendedServices,
        costBreakdown,
        totalCost,
        notes: data.notes || [],
      };

      setCurrentArchitecture(generatedArchitecture);
      setIsGenerated(true);
    } catch (err) {
      console.error("Error generating architecture:", err);
      setError(err instanceof Error ? err.message : "Failed to generate architecture");
      // Keep existing architecture as fallback
      setCurrentArchitecture(MOCK_ARCHITECTURE);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="dashboard">
      <Header />

      {error && (
        <div className="dashboard__error">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)} className="dashboard__error-close">
            ×
          </button>
        </div>
      )}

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
            architecture={currentArchitecture}
            isPreview={!isGenerated}
            isGenerated={isGenerated}
          />
        </main>

        <InsightsPanel architecture={currentArchitecture} isGenerated={isGenerated} />
      </div>
    </div>
  );
}

export default App;
