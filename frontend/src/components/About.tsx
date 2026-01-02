"use client";

export default function About() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-50/50 skew-x-12 translate-x-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h4 className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-3">
              Our Mission
            </h4>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Fashion Shouldn't Be <br />
              <span className="italic font-serif font-light text-slate-500">
                A Guessing Game.
              </span>
            </h2>

            <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
              <p>
                We've all been there—staring at a closet full of clothes but
                feeling like we have nothing to wear. Or buying something
                trendy, only to realize it doesn't look quite right on us.
              </p>
              <p>
                <strong>Clothier AI</strong> was born to solve this. We believe
                style isn't about following every trend; it's about
                understanding the geometry of your own body.
              </p>
              <p>
                Our technology bridges the gap between scientific body analysis
                and personal style, helping you dress with confidence, not
                confusion.
              </p>
            </div>

            {/* Quote Kecil */}
            <div className="mt-8 pt-8 border-t border-slate-200">
              <p className="text-slate-400 text-sm italic">
                "Everyone deserves to look in the mirror and love what they
                see."
              </p>
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                {" "}
                {/* Kolom 1 turun dikit biar estetik */}
                <div className="rounded-2xl overflow-hidden h-48 bg-slate-200 shadow-md transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80"
                    alt="Clothes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 bg-slate-200 shadow-md transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80"
                    alt="Style"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {" "}
                {/* Kolom 2 */}
                <div className="rounded-2xl overflow-hidden h-64 bg-slate-200 shadow-md transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=400&q=80"
                    alt="Fashion"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-emerald-900 rounded-2xl h-48 flex items-center justify-center text-white p-6 text-center shadow-md">
                  <div>
                    <span className="block text-3xl font-bold text-emerald-400">
                      100%
                    </span>
                    <span className="text-sm opacity-80">
                      Personalized for You
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
