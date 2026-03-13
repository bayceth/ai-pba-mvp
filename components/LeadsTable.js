import { saveAs } from "file-saver";

export default function LeadsTable({ leads }) {
  const downloadCSV = () => {
    const csvContent = [
      ["Company", "Email", "Message"],
      ...leads.map((l) => [l.company, l.email, l.message]),
    ]
      .map((e) => e.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "leads.csv");
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Leads ({leads.length})</h3>
        <button
          onClick={downloadCSV}
          className="px-4 py-2 bg-yellow-400 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Download CSV
        </button>
      </div>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 border-b">Company</th>
            <th className="p-3 border-b">Email</th>
            <th className="p-3 border-b">Message</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
            >
              <td className="p-3 border-b">{l.company}</td>
              <td className="p-3 border-b">{l.email}</td>
              <td className="p-3 border-b">{l.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
