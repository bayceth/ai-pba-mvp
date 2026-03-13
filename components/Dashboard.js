import { useState } from "react";
import LeadsTable from "./LeadsTable";

export default function Dashboard() {
  const [niche, setNiche] = useState("");
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateLeads = async () => {
    setLoading(true);
    const res = await fetch("/api/generateLeads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ niche }),
    });
    const data = await res.json();
    setLeads(data);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6">Generate AI Leads</h2>
      <div className="flex gap-4 mb-6">
        <input
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter niche (e.g. Fitness Apps)"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
        />
        <button
          onClick={generateLeads}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition"
        >
          {loading ? "Generating..." : "Generate Leads"}
        </button>
      </div>

      {leads.length > 0 && <LeadsTable leads={leads} />}
    </div>
  );
}
import { useState } from "react";
import LeadsTable from "./LeadsTable";

export default function Dashboard() {
  const [niche, setNiche] = useState("");
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateLeads = async () => {
    setLoading(true);
    const res = await fetch("/api/generateLeads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ niche }),
    });
    const data = await res.json();
    setLeads(data);
    setLoading(false);
  };

  return (
    <div>
      <input
        placeholder="Enter niche"
        value={niche}
        onChange={(e) => setNiche(e.target.value)}
        style={{ padding: 10, marginRight: 10 }}
      />
      <button onClick={generateLeads}>{loading ? "Generating..." : "Generate Leads"}</button>

      {leads.length > 0 && <LeadsTable leads={leads} />}
    </div>
  );
}
