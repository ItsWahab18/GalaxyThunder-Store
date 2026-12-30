// Name, products, SAMPLE prices (US cents)
export const site = { name: "Your Server", tagline: "Build your legend, block by block.", discord: "" };
export const products = [
  { id: "rank-vip", cat: "Ranks", name: "VIP Rank", cents: 499, info: "Chat prefix and lobby particles." },
  { id: "upgrade-mvp", cat: "Upgrades", name: "VIP to MVP", cents: 500, info: "For current VIP players." },
  { id: "pet-fox", cat: "Cosmetics", name: "Fox Companion", cents: 299, info: "A lobby pet. Visual only." },
  { id: "coins-1000", cat: "Coins", name: "1,000 Coins", cents: 399, info: "For cosmetics. No cash value." },
  { id: "bundle-winter", cat: "Bundles", name: "Winter Bundle", cents: 1199, info: "Seasonal trail, hat and pet." },
];
export const money = (c: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(c / 100);
