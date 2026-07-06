import AnalysisForm from "@/components/AnalysisForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar/>
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold leading-tight">
          Ad-to-Landing Page
          <span className="text-blue-500"> Fit Analyzer</span>
        </h1>

        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          Analyze whether your landing page delivers on your ad's promise.
          Detect messaging gaps, trust issues, and conversion opportunities
          using AI.
        </p>

        <div className="mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium">
            Start Analysis
          </button>
          <AnalysisForm />
        </div>
      </section>
    </main>
  );
}