"use client";
import { useState } from "react";
import { products, money } from "../lib/catalog";

export function CopyIp({ ip }: { ip: string }) {
  const [done, set] = useState(false);
  return <button className="btn ghost" onClick={() => navigator.clipboard.writeText(ip).then(() => set(true))}>{done ? "Copied" : `Copy IP: ${ip}`}</button>;
}

export default function Store() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [user, setUser] = useState("");
  const [msg, setMsg] = useState("");
  const list = products.filter((p) => (cat === "All" || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
  const items = Object.entries(cart).filter(([, n]) => n > 0);
  const add = (id: string, d: number) => { setMsg(""); setCart((c) => ({ ...c, [id]: Math.min(10, Math.max(0, (c[id] || 0) + d)) })); };
  async function review() {
    try {
      const r = await fetch("/api/quote", { method: "POST", body: JSON.stringify({ username: user, items: items.map(([id, qty]) => ({ id, qty })) }) });
      const d = await r.json();
      setMsg(r.ok ? `Confirmed total: ${money(d.total)}. Payments are not open yet.` : d.error);
    } catch { setMsg("Could not reach the store. Try again."); }
  }
  return (
    <section id="store" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_20rem]">
      <div>
        <h2 className="text-3xl">Store</h2>
        <p className="opacity-70">Sample products and prices.</p>
        <input className="field my-4" aria-label="Search products" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {["All", ...new Set(products.map((p) => p.cat))].map((c) => <button key={c} aria-pressed={c === cat} className={`btn ${c === cat ? "" : "ghost"}`} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <ul className="mt-6 divide-y divide-white/15">
          {list.map((p) => <li key={p.id} className="flex items-center justify-between gap-4 py-5">
            <div><h3 className="text-xl">{p.name}</h3><p className="opacity-70">{p.info}</p></div>
            <button className="btn shrink-0" aria-label={`Add ${p.name}, ${money(p.cents)}`} onClick={() => add(p.id, 1)}>{money(p.cents)} +</button>
          </li>)}
          {!list.length && <li className="py-5">No products match. Clear the search.</li>}
        </ul>
      </div>
      <aside aria-label="Cart" className="h-fit bg-(--color-surface) p-5 lg:sticky lg:top-4">
        <h2 className="text-2xl">Your cart</h2>
        {!items.length && <p className="py-3 opacity-70">Empty. Add something from the store.</p>}
        {items.map(([id, n]) => <div key={id} className="flex items-center gap-2 py-2">
          <span className="grow">{products.find((p) => p.id === id)!.name} × {n}</span>
          <button className="btn ghost" aria-label="Remove one" onClick={() => add(id, -1)}>−</button>
        </div>)}
        <label className="mt-4 block">Minecraft username<input className="field mt-1" value={user} maxLength={16} onChange={(e) => { setUser(e.target.value); setMsg(""); }} /></label>
        <button className="btn mt-3 w-full" onClick={review}>Review order</button>
        <p role="status" className="mt-3">{msg}</p>
      </aside>
    </section>
  );
}
