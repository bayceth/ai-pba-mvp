
import { useState } from "react";

export default function Dashboard() {
  const [niche, setNiche] = useState("");
  const [leads, setLeads] = useState([]);

  const generateLeads = async () => {
    const res = await fetch("/api/generateLeads", {
      method: "POST",
      body: JSON.stringify({ niche })
    });
    const data = await res.json();
    setLeads(data);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter niche (e.g. fitness apps)"
        value={niche}
        onChange={(e)=>setNiche(e.target.value)}
        style={{padding:10,marginRight:10}}
      />
      <button onClick={generateLeads}>Generate Leads</button>

      <ul>
        {leads.map((l,i)=>(
          <li key={i}>
            {l.company} - {l.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
