import Link from "next/link";
import { GraduationCap, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span className="grid size-8 place-items-center rounded-[8px] bg-slate-100 text-teal-700">
            <GraduationCap aria-hidden="true" className="size-4" />
          </span>
          <span>LeaseLens is an educational tool, not legal advice.</span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <Link className="focus-ring rounded-[8px] hover:text-slate-950" href="/analyze">
            Analyze
          </Link>
          <Link className="focus-ring rounded-[8px] hover:text-slate-950" href="/about">
            About
          </Link>
          <a
            className="focus-ring inline-flex items-center gap-2 rounded-[8px] hover:text-slate-950"
            href="mailto:indrasena.pr@gmail.com"
          >
            <Mail aria-hidden="true" className="size-4" />
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
