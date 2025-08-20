export default function Home() {
  return (
    <main className="container-wide hero">
      <section className="rounded-2xl p-10 bg-white/70 border border-[var(--border)] shadow-soft">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl leading-tight">
            Beauty & Anti-Aging <span className="text-brand-500">AI Agent</span> — MVP
          </h1>
          <p className="mt-4 text-lg text-[var(--text-muted)]">
            Scan → Advise → Offer → Book → ROAS. Minimal • Clean • Modern AI theme for skincare and hair clinics.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/scan" className="btn btn-primary">Start Free Scan</a>
            <a href="/ads" className="btn btn-ghost">View Ads Dashboard</a>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="kpi">
              <div className="kpi-label">Leads (today)</div>
              <div className="kpi-value">32</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Bookings</div>
              <div className="kpi-value">11</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Revenue (THB)</div>
              <div className="kpi-value">75,900</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">ROAS</div>
              <div className="kpi-value">3.4×</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
