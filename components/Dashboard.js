
import { useState } from "react"
import LeadsTable from "./LeadsTable"
import { FaSpinner } from "react-icons/fa"

export default function Dashboard(){

const [niche,setNiche] = useState("")
const [leads,setLeads] = useState([])
const [loading,setLoading] = useState(false)

async function generate(){

setLoading(true)

const res = await fetch("/api/generateLeads",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({niche})
})

const data = await res.json()

setLeads(data)
setLoading(false)

}

return(

<div className="w-full max-w-3xl">

<div className="flex gap-2 mb-6">

<input
className="flex-1 p-3 border rounded-lg"
placeholder="Enter niche (ex: fitness apps)"
value={niche}
onChange={e=>setNiche(e.target.value)}
/>

<button
onClick={generate}
className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
>

{loading && <FaSpinner className="animate-spin" />}
Generate Leads

</button>

</div>

{leads.length>0 && <LeadsTable leads={leads} />}

</div>

)
}
