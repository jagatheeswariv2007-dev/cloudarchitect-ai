import { PROMPT_PLACEHOLDER } from "../../data/mockArchitecture";
import "./PromptPanel.css";

interface PromptPanelProps {
  prompt: string;
  isGenerating: boolean;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
}

export function PromptPanel({
  prompt,
  isGenerating,
  onPromptChange,
  onGenerate,
}: PromptPanelProps) {
  return (
    <section className="prompt-panel">
      <div className="prompt-panel__intro">
        <h2 className="prompt-panel__title">Describe Your Application Infrastructure</h2>
        <p className="prompt-panel__description">
          Describe your application in natural language — include features, traffic
          expectations, storage needs, and availability requirements. CloudArchitect AI
          will recommend an AWS architecture tailored to your use case.
        </p>
      </div>

      <label className="prompt-panel__label" htmlFor="architecture-prompt">
        Application requirements
      </label>
      <textarea
        id="architecture-prompt"
        className="prompt-panel__textarea"
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        placeholder={PROMPT_PLACEHOLDER}
        rows={5}
      />

      <div className="prompt-panel__actions">
        <button
          type="button"
          className="prompt-panel__button"
          onClick={onGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? "Generating Architecture..." : "Generate AWS Architecture"}
        </button>
      </div>
    </section>
  );
}
