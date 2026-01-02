export default function Features() {
  return (
    <footer className="bg-slate-900 text-white py-20 border-t border-slate-800">
      <div id="features" className="max-w-6xl mx-auto px-6">
        {/* Top Section: Features */}
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {[
            {
              title: "Privacy First",
              desc: "No photo storage. Processed in RAM only.",
            },
            { title: "Instant AI", desc: "Results in under 2 seconds." },
            {
              title: "Curated Style",
              desc: "Expert fashion rules applied to your shape.",
            },
          ].map((f, i) => (
            <div key={i}>
              <h3 className="text-lg font-bold mb-2 text-emerald-400">
                {f.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom Section: Branding */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-2xl font-bold tracking-tight">
            Clothier<span className="text-emerald-500">AI</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 Clothier Intelligence. Crafted for portfolio.
          </p>
        </div>
      </div>
    </footer>
  );
}
