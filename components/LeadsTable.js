
import { saveAs } from "file-saver"

export default function LeadsTable({leads}){

function download(){

const rows = [
["Company","Email","Message"],
...leads.map(l=>[l.company,l.email,l.message])
]

const csv = rows.map(r=>r.join(",")).join("\n")

const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"})

saveAs(blob,"leads.csv")

}

return(

<div className="bg-white p-6 rounded-xl shadow">

<div className="flex justify-between mb-4">
<h3 className="text-lg font-semibold">Leads ({leads.length})</h3>

<button
onClick={download}
className="bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500"
>
Download CSV
</button>
</div>

<table className="w-full text-sm">

<thead className="text-left border-b">
<tr>
<th className="py-2">Company</th>
<th>Email</th>
<th>Message</th>
</tr>
</thead>

<tbody>

{leads.map((l,i)=>(
<tr key={i} className="border-b hover:bg-gray-50">
<td className="py-2">{l.company}</td>
<td>{l.email}</td>
<td>{l.message}</td>
</tr>
))}

</tbody>

</table>

</div>

)
}
