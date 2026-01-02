"use client";

export default function Hero() {
  const scrollToAnalyzer = () => {
    document
      .getElementById("analyzer-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const fashionImages = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=300&q=80",
  ];

  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-100/40 rounded-full blur-3xl -z-10 opacity-60 pointer-events-none" />

      <div className="w-full max-w-6xl mb-10 relative">
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-transparent to-white pointer-events-none"></div>

        <div className="flex justify-center items-end gap-4 overflow-hidden py-4 opacity-90">
          {fashionImages.map((src, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl overflow-hidden shadow-lg border-2 border-white transform transition-transform hover:-translate-y-2 duration-500
                ${
                  idx === 2
                    ? "w-40 h-60 z-0"
                    : "w-32 h-48 grayscale hover:grayscale-0"
                } 
                ${""}
              `}
            >
              <img
                src={src}
                alt="Fashion Model"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Badge Kecil */}
      <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-100 animate-fade-in">
        AI-Powered Stylist
      </span>

      {/* 4. Headline Utama */}
      <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-[1.1] text-balance max-w-4xl">
        Elevate Your Style with <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
          Body-Shape Intelligence
        </span>
      </h1>

      {/* 5. Subtitle */}
      <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl text-balance leading-relaxed mx-auto">
        Stop guessing. Let our AI analyze your unique proportions to curate
        outfits that fit you perfectly.
      </p>

      {/* 6. Tombol Aksi */}
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center relative z-20">
        <button
          onClick={scrollToAnalyzer}
          className="px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold text-lg shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1 transition-all duration-300"
        >
          Analyze My Body
        </button>
        <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold text-lg hover:bg-slate-50 transition-all">
          View Demo
        </button>
      </div>

      {/* 7. Social Proof / Trust */}
      <div className="mt-16 flex flex-col items-center gap-4">
        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">
          Trusted by Fashion Enthusiasts
        </p>
        <div className="flex -space-x-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
            >
              {/* Avatar Placeholder */}
              <img
                src={`https://i.pravatar.cc/100?img=${i + 20}`}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
