'use client';
import { useState } from "react";

const templates = [
  { key: "ulthera", name: "Ulthera Prime", base: 8900 },
  { key: "profhilo", name: "Profhilo", base: 12900 },
  { key: "radiesse", name: "Radiesse", base: 15900 },
  { key: "fue", name: "FUE Hair", base: 39000 },
];

export default function OfferBuilder() {
  const [selected, setSelected] = useState(templates[0]);
  const [discount, setDiscount] = useState(0);

  const price = Math.max(0, selected.base - discount);
  const copy = `💜 ${selected.name} — เพียง ${price.toLocaleString()}฿ (จาก ${selected.base.toLocaleString()}฿)\n
• AI สแกนผิว/เส้นผมฟรี → แพทย์แนะนำส่วนตัว\n• จองคิวผ่าน LINE: yourline.me\n\n#โปรโมชั่น #คลินิกความงาม`;

  return (
    <main className="container-narrow space-y-6">
      <div className="card">
        <h2 className="font-display text-2xl">Offer Builder</h2>
        <p className="text-[var(--text-muted)] mb-4">Create ready-to-post ad copy with pricing.</p>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-3">
            <label className="text-sm text-[var(--text-muted)]">Template</label>
            <select className="w-full rounded-xl border border-[var(--border)] bg-white/80 px-3 py-2"
              value={selected.key}
              onChange={(e)=>setSelected(templates.find(t=>t.key===e.target.value)!)}
            >
              {templates.map(t=>(<option key={t.key} value={t.key}>{t.name}</option>))}
            </select>

            <label className="text-sm text-[var(--text-muted)]">Discount (THB)</label>
            <input type="number" className="w-full rounded-xl border border-[var(--border)] bg-white/80 px-3 py-2"
              value={discount} onChange={(e)=>setDiscount(parseInt(e.target.value||"0"))}
            />
            <div className="kpi">
              <div className="kpi-label">Final Price</div>
              <div className="kpi-value">{price.toLocaleString()}฿</div>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-[var(--text-muted)]">Ad Copy</label>
            <textarea className="w-full h-56 rounded-xl border border-[var(--border)] bg-white/80 px-3 py-2"
              value={copy} readOnly />
            <div className="mt-3 flex gap-2">
              <button className="btn btn-primary" onClick={()=>navigator.clipboard.writeText(copy)}>Copy</button>
              <button className="btn btn-ghost">Export TXT</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
