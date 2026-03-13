import { useState } from "react";

export default function Home() {
  const [niche, setNiche] = useState("");

  const generateLeads = async () => {
    const res = await fetch("/api/generateLeads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ niche })
    });

    const data = await res.json();
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Lead Generator</h1>

      <input
        placeholder="Enter niche"
        value={niche}
        onChange={(e) => setNiche(e.target.value)}
      />

      <button onClick={generateLeads}>
        Generate Leads
      </button>
    </div>
  );
}
