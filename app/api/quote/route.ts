import { products } from "../../../lib/catalog";
const bad = (error: string) => Response.json({ error }, { status: 400 });
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (typeof b?.username !== "string" || !/^[A-Za-z0-9_]{3,16}$/.test(b.username)) return bad("Enter a Java username: 3–16 letters, numbers or _.");
  if (!Array.isArray(b.items) || !b.items.length || b.items.length > 20) return bad("Add at least one item.");
  let total = 0;
  const seen = new Set<string>();
  for (const i of b.items) {
    const p = products.find((x) => x.id === i?.id);
    if (!p || seen.has(p.id) || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 10) return bad("A cart item is invalid.");
    seen.add(p.id);
    total += p.cents * i.qty;
  }
  return Response.json({ total });
}
