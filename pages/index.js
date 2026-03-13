
import Dashboard from "../components/Dashboard";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-indigo-600">AI Personal Business Agent</h1>
        <p className="mt-2 text-gray-700 text-lg">Generate leads, marketing content, and automate your business.</p>
      </div>
      <Dashboard />
    </div>
  );
}
