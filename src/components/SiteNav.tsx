"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
const links = [
  { href: "/about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#teams", label: "Involvement" },
  { href: "/#skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
] as const;

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.classList.contains("dark") ? "light" : "dark";
  root.className = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content", theme === "dark" ? "#000000" : "#fafaf9"
  );
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Keep the toggle usable when browser storage is disabled.
  }
}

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
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            <span className="to-light"><Sun size={18} aria-hidden /><span className="sr-only">Switch to light mode</span></span>
            <span className="to-dark"><Moon size={18} aria-hidden /><span className="sr-only">Switch to dark mode</span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
