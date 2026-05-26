import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  GraduationCap,
  Layers3,
  MapPinned,
  Scale,
  SearchCheck
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why LeaseLens exists, how its rule-based analyzer works, and what student housing tools are planned next."
};

const roadmap = [
  {
    title: "PDF upload",
    text: "Extract lease text from common document formats while keeping the review flow simple.",
    icon: FileText
  },
  {
    title: "Clause comparison",
    text: "Compare similar clauses across leases so students can see what changed and what deserves attention.",
    icon: Layers3
  },
  {
    title: "City-specific tenant resources",
    text: "Point renters toward official and nonprofit resources for their local market.",
    icon: MapPinned
  },
  {
    title: "Student housing database",
    text: "Collect structured, student-friendly information about buildings, costs, and lease patterns.",
    icon: GraduationCap
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="container-shell py-16 lg:py-20">
          <p className="mb-5 inline-flex items-center gap-2 rounded-[8px] border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">
            <Scale aria-hidden="true" className="size-4" />
            About LeaseLens
          </p>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h1 className="text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
              Students deserve lease clarity before a signature creates pressure.
            </h1>
            <p className="text-lg leading-8 text-slate-600">
              Apartment leases can bundle legal language, fees, house rules, and move-out obligations into a document that students are expected to understand quickly. LeaseLens turns common clauses into plain-English flags and practical questions.
            </p>
          </div>
        </div>
      </section>

      <section className="container-shell grid gap-8 py-16 lg:grid-cols-3">
        <article className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-line">
          <div className="mb-5 grid size-11 place-items-center rounded-[8px] bg-slate-100 text-teal-700">
            <GraduationCap aria-hidden="true" className="size-5" />
          </div>
          <h2 className="text-xl font-semibold text-slate-950">Why students need it</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Students often rent for the first time while juggling school, jobs, roommates, guarantors, and tight housing deadlines. Clearer questions can prevent expensive surprises.
          </p>
        </article>
        <article className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-line">
          <div className="mb-5 grid size-11 place-items-center rounded-[8px] bg-slate-100 text-teal-700">
            <SearchCheck aria-hidden="true" className="size-5" />
          </div>
          <h2 className="text-xl font-semibold text-slate-950">How the analyzer works</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            The current analyzer uses local, rule-based text matching for categories like broker fees, deposits, guarantors, renewals, sublets, utilities, and early termination.
          </p>
        </article>
        <article className="rounded-[8px] border border-rose-200 bg-rose-50 p-6 shadow-line">
          <div className="mb-5 grid size-11 place-items-center rounded-[8px] bg-white text-rose-700">
            <Scale aria-hidden="true" className="size-5" />
          </div>
          <h2 className="text-xl font-semibold text-slate-950">Important disclaimer</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            LeaseLens is an educational tool, not legal advice. It may miss clauses, misunderstand wording, or flag language that is normal in some places. For legal decisions, consult a qualified attorney or tenant organization.
          </p>
        </article>
      </section>

      <section className="border-y border-slate-200 bg-slate-950 text-white">
        <div className="container-shell py-16">
          <div className="mb-8 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase text-teal-200">
              Roadmap
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              A student housing toolkit, starting with lease language.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-[8px] border border-white/10 bg-white/8 p-5">
                  <div className="mb-4 grid size-10 place-items-center rounded-[8px] bg-white/10 text-teal-100">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                </article>
              );
            })}
          </div>
          <Link
            href="/analyze"
            className="focus-ring mt-8 inline-flex items-center justify-center gap-2 rounded-[8px] bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-teal-50"
          >
            Analyze a Lease
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
