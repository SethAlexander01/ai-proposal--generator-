import { useState } from "react";

export default function ProposalForm({ setProposals }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, type: "proposal" })
    });
    const data = await res.json();
    setProposals(prev => [data, ...prev]);
    setLoading(false);
  };

  return (
    <div className="mb-4">
      <textarea
        placeholder="Paste job description or client brief..."
        className="w-full p-2 border rounded mb-2"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Proposal"}
      </button>
    </div>
  );
}
