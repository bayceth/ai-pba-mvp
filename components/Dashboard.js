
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
