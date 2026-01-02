// Lokasi file: src/app/body-analyzer/page.js
"use client";
import { useState } from "react";

export default function BodyAnalyzerPage() {
  // 1. State untuk nyimpen data
  const [file, setFile] = useState(null);
  const [hasil, setHasil] = useState(null);
  const [loading, setLoading] = useState(false);

  // 2. Fungsi saat user pilih file
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // 3. Fungsi saat tombol "Analisa" ditekan
  const handleAnalisa = async (e) => {
    e.preventDefault();
    if (!file) return alert("Pilih foto dulu!");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // KIRIM KE PYTHON (Port 5001)
      const res = await fetch("http://localhost:5001/predict", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      // SIMPAN HASIL DARI PYTHON
      setHasil(data);
    } catch (error) {
      console.error(error);
      alert("Gagal konek ke Python. Pastikan app.py jalan!");
    }
    setLoading(false);
  };

  // 4. TAMPILAN (HTML/JSX)
  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-5">Cek Bentuk Tubuh AI</h1>

      {/* Form Upload */}
      <form onSubmit={handleAnalisa} className="flex gap-2 mb-5">
        <input
          type="file"
          onChange={handleFileChange}
          className="border p-2 rounded w-full"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Loading..." : "Cek"}
        </button>
      </form>

      {/* Menampilkan Hasil jika sudah ada */}
      {hasil && (
        <div className="bg-gray-100 p-5 rounded-lg border border-gray-300">
          <h2 className="text-xl font-bold text-blue-800">
            Tipe Tubuh: {hasil.body_type}
          </h2>
          <p className="mt-2 text-gray-700">
            <strong>Saran:</strong> {hasil.recommendation}
          </p>
          <div className="mt-4 text-sm text-gray-500">
            Detail: Bahu {hasil.metrics.shoulder_width}px, Pinggul{" "}
            {hasil.metrics.hip_width}px
          </div>
        </div>
      )}
    </div>
  );
}
