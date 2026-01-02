"use client";
import { useState } from "react";
import { outfitData, OutfitRecommendation } from "@/data/outfits";

export default function BodyAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [resultKey, setResultKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentRecommendation: OutfitRecommendation | null = resultKey
    ? outfitData[resultKey] || outfitData["Rectangle"]
    : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResultKey(null);
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5001";

    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setResultKey(data.body_type);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Failed to connect to AI server.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResultKey(null);
    setError(null);
  };

  return (
    <section id="analyzer-section" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            AI Body Analysis
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Upload a full-body photo. Our AI will precisely detect your body
            measurements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div
              className={`relative group border-2 border-dashed rounded-3xl transition-all duration-300 overflow-hidden aspect-[3/4] flex flex-col items-center justify-center ${
                preview
                  ? "border-emerald-500 bg-emerald-50/10"
                  : "border-slate-200 hover:border-emerald-400 hover:bg-slate-50"
              }`}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-900 font-medium">
                    Click to upload photo
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    JPG/PNG format. Full body required.
                  </p>
                </div>
              )}

              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
                onChange={handleFileChange}
                disabled={loading || !!resultKey}
              />

              {preview && !loading && !resultKey && (
                <button
                  onClick={handleReset}
                  className="absolute top-4 right-4 bg-white/80 p-2 rounded-full shadow-sm hover:bg-white text-slate-600"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </button>
              )}
            </div>

            {!resultKey && (
              <button
                onClick={handleSubmit}
                disabled={!file || loading}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {loading ? "Analyzing..." : "Analyze Now"}
              </button>
            )}

            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm text-center">
                {error}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {currentRecommendation ? (
              <div className="space-y-8 animate-fade-in-up">
                <div className="bg-emerald-900 text-white p-8 rounded-3xl relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

                  <h3 className="text-emerald-300 font-medium uppercase tracking-wider text-sm mb-2">
                    Analysis Result
                  </h3>
                  <h2 className="text-4xl font-bold mb-4">
                    {currentRecommendation.title}
                  </h2>
                  <p className="text-emerald-100/90 leading-relaxed text-lg mb-6">
                    {currentRecommendation.description}
                  </p>

                  <div className="inline-block bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                    <span className="text-sm font-semibold text-emerald-200">
                      Key Traits:{" "}
                    </span>
                    <span className="text-sm text-white">
                      {currentRecommendation.keyTraits}
                    </span>
                  </div>
                </div>

                <div className="bg-emerald-900 p-4 rounded-xl backdrop-blur-sm border border-white/20 mb-6">
                  <p className="text-emerald-50 text-lg leading-relaxed italic">
                    "{currentRecommendation.positiveFeedback}"
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                    <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
                      <span>✅</span> Do's
                    </h4>
                    <ul className="space-y-2">
                      {currentRecommendation.tips.map((tip, i) => (
                        <li
                          key={i}
                          className="text-sm text-green-900 flex items-start gap-2"
                        >
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0"></span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                    <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
                      <span>❌</span> Avoid
                    </h4>
                    <ul className="space-y-2">
                      {currentRecommendation.avoid.map((tip, i) => (
                        <li
                          key={i}
                          className="text-sm text-red-900 flex items-start gap-2"
                        >
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span>Curated Outfit Ideas</span>
                    <span className="h-px flex-1 bg-slate-200"></span>
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {currentRecommendation.images.map((img, i) => (
                      <div key={i} className="group cursor-pointer">
                        <div className="aspect-[3/4] rounded-2xl bg-slate-100 overflow-hidden relative mb-3 border border-slate-100">
                          {/* Outfit Image */}
                          <img
                            src={img.src}
                            alt={img.name}
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://via.placeholder.com/300x400?text=No+Image";
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <p className="text-sm font-medium text-slate-800">
                          {img.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="text-slate-500 hover:text-slate-900 text-sm font-medium underline underline-offset-4 w-full text-center py-4"
                >
                  Try Another Photo
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-3xl p-8 lg:h-[calc(100%-1rem)] flex flex-col justify-center border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">
                  Photo Tips for Accuracy
                </h3>
                <ul className="space-y-6">
                  {[
                    {
                      title: "Full Body Shot",
                      desc: "Ensure head to toe is clearly visible in the frame.",
                    },
                    {
                      title: "Fitted Clothing",
                      desc: "Wear clothes that are not too baggy so body curves are visible.",
                    },
                    {
                      title: "Stand Straight",
                      desc: "Stand upright facing the camera, arms slightly apart.",
                    },
                    {
                      title: "Plain Background",
                      desc: "Avoid backgrounds that are too cluttered.",
                    },
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-600 font-bold text-sm shrink-0 shadow-sm">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 text-sm">
                          {item.title}
                        </h4>
                        <p className="text-slate-500 text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
