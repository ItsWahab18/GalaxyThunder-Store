import "./globals.css";
import { site } from "../lib/catalog";
export const metadata = { title: `${site.name} Store`, description: site.tagline, icons: { icon: "/logo.svg" }, openGraph: { title: `${site.name} Store`, description: site.tagline } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600&family=Manrope:wght@400;700&display=swap" /></head><body>{children}</body></html>;
}
