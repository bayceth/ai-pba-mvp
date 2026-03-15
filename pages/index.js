
import Dashboard from "../components/Dashboard"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center pt-20">
      <h1 className="text-4xl font-bold text-indigo-600 mb-4">
        AI Personal Business Agent
      </h1>
      <p className="mb-10 text-gray-600">Generate leads with AI</p>
      <Dashboard />
    </div>
  )
}
