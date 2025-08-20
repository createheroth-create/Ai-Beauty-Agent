'use client';
import { useState } from "react";

export default function ScanPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [reportUrl, setReportUrl] = useState<string | null>(null);

  const submit = async () => {
    if (!file) return;
    const form = new FormData();
    form.append("photo", file);
    setLoading(true);
    setReportUrl(null);
    try {
      const res = await fetch("/api/scan", { method: "POST", body: form });
      const data = await res.json();
      setReportUrl(data?.report_url || null);
    } catch (e) {
      alert("Scan failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-narrow">
      <div className="card">
        <h2 className="font-display text-2xl mb-2">Free AI Skin Scan</h2>
        <p className="text-[var(--text-muted)] mb-6">Upload a clear face photo (front). We’ll analyze & generate a PDF with recommendations.</p>

        <div className="flex flex-col md:flex-row gap-4 items-center">
          <input
            type="file"
            accept="image/*"
            onChange={(e)=>setFile(e.target.files?.[0] || null)}
            className="block w-full cursor-pointer rounded-xl border border-[var(--border)] bg-white/70 px-4 py-3"
          />
          <button onClick={submit} disabled={!file || loading} className="btn btn-primary min-w-[160px]">
            {loading ? "Scanning..." : "Scan Now"}
          </button>
        </div>

        {reportUrl && (
          <div className="mt-6">
            <a href={reportUrl} className="btn btn-ghost" target="_blank">Open PDF Report</a>
          </div>
        )}
      </div>
    </main>
  );
}
