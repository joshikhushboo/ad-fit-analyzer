export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">
          AdFit AI
        </h1>

        <span className="text-gray-400 text-sm">
          LLM-powered Ad Analyzer
        </span>
      </div>
    </nav>
  );
}