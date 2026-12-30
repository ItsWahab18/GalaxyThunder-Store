import Store, { CopyIp } from "./store";
import { site } from "../lib/catalog";

export default async function Home() {
  const ip = process.env.SERVER_IP;
  const s = ip ? await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(ip)}`, { headers: { "User-Agent": "mc-store" }, next: { revalidate: 60 } }).then((r) => r.json()).catch(() => null) : null;
  return (
    <>
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-5">
        <span className="flex items-center gap-3 text-xl"><img src="/logo.svg" alt="" width={36} height={36} />{site.name}</span>
        <a className="btn ghost" href="#store">Open store</a>
      </nav>
      <main>
        <header className="mx-auto max-w-6xl px-5 pt-20">
          <h1 className="max-w-3xl text-5xl leading-tight md:text-7xl">{site.tagline}</h1>
          <p className="mt-4 text-lg opacity-80">{s ? (s.online ? `Server online, ${s.players?.online ?? 0} playing` : "Server offline") : "Ranks, cosmetics and bundles for our community."}</p>
          <div className="mt-8 flex flex-wrap gap-3"><a className="btn" href="#store">Open store</a>{ip && <CopyIp ip={ip} />}{site.discord && <a className="btn ghost" href={site.discord}>Join Discord</a>}</div>
          <svg viewBox="0 0 120 24" className="mt-14 w-full fill-(--color-surface)" aria-hidden="true"><path d="M0 24V16h8v-4h8v4h12V8h6V4h8v4h6v8h14v-4h10V6h8v6h8v6h14v-8h10v-4h8v18z" /></svg>
        </header>
        <Store />
      </main>
      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm opacity-70">Not an official Minecraft service. Not approved by or associated with Mojang or Microsoft.</footer>
    </>
  );
}
