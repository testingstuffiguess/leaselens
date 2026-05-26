import Link from "next/link";
import { ArrowRight, FileSearch, ShieldCheck } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/analyze", label: "Analyzer" },
  { href: "/about", label: "About" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/86 backdrop-blur-xl">
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-[8px]">
          <span className="grid size-9 place-items-center rounded-[8px] bg-teal-700 text-white shadow-sm">
            <FileSearch aria-hidden="true" className="size-5" />
          </span>
          <span className="text-lg font-semibold text-slate-950">LeaseLens</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-[8px] px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/analyze"
          className="focus-ring hidden items-center gap-2 rounded-[8px] bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:inline-flex"
        >
          <ShieldCheck aria-hidden="true" className="size-4" />
          Analyze
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </header>
  );
}
