export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300 glass border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            C
          </div>
          <span className="font-semibold text-xl tracking-tight text-slate-800">
            Clothier<span className="text-emerald-600">AI</span>
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
          <a href="#" className="hover:text-emerald-600 transition-colors">
            How it Works
          </a>
          <a
            href="#features"
            className="hover:text-emerald-600 transition-colors"
          >
            Features
          </a>
        </nav>
        <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-900/10">
          Get Started
        </button>
      </div>
    </header>
  );
}
