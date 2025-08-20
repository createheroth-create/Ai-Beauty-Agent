async function getData() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/ads`, { cache: "no-store" });
    return await res.json();
  } catch (e) {
    return { ok: true, items: [], options: {} };
  }
}

export default async function AdsPage() {
  const data = await getData();
  const items = Array.isArray(data?.items) ? data.items : [];
  const kpi = items.reduce((acc, it) => {
    acc.spend += Number(it.spend_thb || 0);
    acc.revenue += Number(it.revenue_thb || 0);
    acc.clicks += Number(it.clicks || 0);
    acc.leads += Number(it.leads || 0);
    return acc;
  }, { spend:0, revenue:0, clicks:0, leads:0 });
  const roas = kpi.spend > 0 ? (kpi.revenue / kpi.spend).toFixed(2) : "—";

  return (
    <main className="container-wide space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="kpi"><div className="kpi-label">Spend (THB)</div><div className="kpi-value">{kpi.spend.toLocaleString()}</div></div>
        <div className="kpi"><div className="kpi-label">Revenue (THB)</div><div className="kpi-value">{kpi.revenue.toLocaleString()}</div></div>
        <div className="kpi"><div className="kpi-label">Leads</div><div className="kpi-value">{kpi.leads.toLocaleString()}</div></div>
        <div className="kpi"><div className="kpi-label">ROAS</div><div className="kpi-value">{roas}×</div></div>
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl">Ads Performance</h2>
          <div className="flex gap-2">
            <input className="px-3 py-2 rounded-xl border border-[var(--border)]" placeholder="Search campaign..." />
            <button className="btn btn-ghost">Export CSV</button>
            <button className="btn btn-primary">Export PDF</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Campaign</th><th>Platform</th><th>Ad</th><th>Spend</th><th>Impr.</th><th>Clicks</th><th>Leads</th><th>Bookings</th><th>Revenue</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && <tr><td className="py-10 text-center text-[var(--text-muted)]" colSpan={10}>No data yet</td></tr>}
              {items.map((it:any, i:number) => (
                <tr key={i}>
                  <td>{it.campaign}</td>
                  <td>{it.platform}</td>
                  <td>{it.ad_name}</td>
                  <td>{Number(it.spend_thb||0).toLocaleString()}</td>
                  <td>{Number(it.impressions||0).toLocaleString()}</td>
                  <td>{Number(it.clicks||0).toLocaleString()}</td>
                  <td>{Number(it.leads||0).toLocaleString()}</td>
                  <td>{Number(it.bookings||0).toLocaleString()}</td>
                  <td>{Number(it.revenue_thb||0).toLocaleString()}</td>
                  <td>{it.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
