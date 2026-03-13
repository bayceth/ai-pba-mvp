
import { saveAs } from "file-saver";

export default function LeadsTable({ leads }) {
  const downloadCSV = () => {
    const csvContent = [
      ["Company", "Email", "Message"],
      ...leads.map(l => [l.company, l.email, l.message])
    ].map(e => e.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "leads.csv");
  };

  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={downloadCSV}>Download CSV</button>
      <table border="1" style={{ marginTop: 10, width: "100%" }}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Email</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l,i) => (
            <tr key={i}>
              <td>{l.company}</td>
              <td>{l.email}</td>
              <td>{l.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
