import Link from "next/link";
import { siteConfig } from "@/data/site";
const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#teams", label: "Teams" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;
export function SiteNav() {
  return (
    <header className="simple-header">
      <nav className="simple-nav" aria-label="Primary">
        <Link href="/" className="simple-brand">
          <span aria-hidden="true">AT</span>{siteConfig.name}
        </Link>
        <div className="simple-nav-links">
          {links.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
