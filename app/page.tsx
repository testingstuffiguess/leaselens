import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  Building2,
  CheckCircle2,
  FileSearch,
  KeyRound,
  ListChecks,
  MapPin,
  ShieldCheck,
  Users
} from "lucide-react";

export const metadata: Metadata = {
  title: "Understand your lease before you sign",
  description:
    "LeaseLens helps students spot confusing apartment lease clauses, hidden costs, and tenant obligations in plain English."
};

const features = [
  {
    title: "Hidden fees",
    description:
      "Spot broker fees, late fees, utility charges, and other costs that can change the real monthly price.",
    icon: BadgeDollarSign
  },
  {
    title: "Renewal & sublet terms",
    description:
      "See where renewal timing, roommate changes, study abroad plans, or summer sublets could get complicated.",
    icon: ListChecks
  },
  {
    title: "Deposit & guarantor obligations",
    description:
      "Surface language about deposits, deductions, guarantor liability, and move-out responsibilities.",
    icon: KeyRound
  }
];

const proofPoints = [
  { value: "12", label: "risk categories" },
  { value: "0", label: "lease uploads" },
  { value: "100%", label: "frontend-only" }
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 fine-grid opacity-70" aria-hidden="true" />
        <div className="container-shell relative grid gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-[8px] border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">
              <ShieldCheck aria-hidden="true" className="size-4" />
              Educational lease clarity for student renters
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] text-slate-950 md:text-6xl">
              Understand your lease before you sign.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              LeaseLens helps students spot confusing clauses, hidden costs, and tenant obligations in plain English.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/analyze"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-[8px] bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                <FileSearch aria-hidden="true" className="size-4" />
                Analyze a Lease
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/analyze?sample=true"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-[8px] border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-teal-300 hover:bg-teal-50"
              >
                <CheckCircle2 aria-hidden="true" className="size-4 text-teal-700" />
                Try Sample Lease
              </Link>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-500">
              LeaseLens is an educational tool, not legal advice.
            </p>
            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {proofPoints.map((point) => (
                <div
                  key={point.label}
                  className="rounded-[8px] border border-slate-200 bg-white/86 px-4 py-3 shadow-line backdrop-blur"
                >
                  <p className="text-2xl font-semibold text-slate-950">{point.value}</p>
                  <p className="mt-1 text-sm font-medium text-slate-600">{point.label}</p>
                </div>
              ))}
            </div>
          </div>

          <HeroPreview />
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase text-teal-700">
            What it flags
          </p>
          <h2 className="text-3xl font-semibold text-slate-950 md:text-4xl">
            A clearer read on clauses that change the real cost and flexibility of an apartment.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-line transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="mb-5 grid size-11 place-items-center rounded-[8px] bg-slate-100 text-teal-700">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-950 text-white">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-[8px] border border-white/15 bg-white/10 px-3 py-1 text-sm font-semibold text-teal-100">
              <MapPin aria-hidden="true" className="size-4" />
              Built for student rental markets
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Built for students renting in NYC and college towns
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Students often sign under time pressure, with guarantor requirements, broker fees, roommate changes, and renewal decisions packed into dense lease language.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <MarketPoint
              icon={<Building2 aria-hidden="true" className="size-5" />}
              title="NYC apartments"
              text="Broker fees, guarantors, sublets, deposits, and recurring utility questions show up early."
            />
            <MarketPoint
              icon={<Users aria-hidden="true" className="size-5" />}
              title="College towns"
              text="Roommate changes, summer plans, pet rules, and early termination terms can shape the year."
            />
          </div>
        </div>
      </section>
    </>
  );
}

function HeroPreview() {
  return (
    <div className="rounded-[8px] border border-slate-200 bg-white shadow-soft">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-teal-500" />
        </div>
        <span className="text-xs font-semibold uppercase text-slate-500">
          LeaseLens dashboard
        </span>
      </div>
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="border-b border-slate-200 p-5 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-950">Lease excerpt</span>
            <span className="rounded-[8px] bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              Local scan
            </span>
          </div>
          <div className="space-y-3 text-sm leading-6 text-slate-600">
            <p className="rounded-[8px] bg-slate-50 p-3">
              Tenant acknowledges that a broker fee equal to 15% of annual rent is due before keys are released.
            </p>
            <p className="rounded-[8px] border border-amber-200 bg-amber-50 p-3 text-amber-900">
              Rent may increase by up to 8% at renewal if market conditions change.
            </p>
            <p className="rounded-[8px] bg-slate-50 p-3">
              Subletting or roommate replacement requires prior written consent from landlord.
            </p>
          </div>
        </div>
        <div className="p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-950">Risk summary</span>
            <span className="rounded-[8px] border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800">
              High
            </span>
          </div>
          <div className="mb-5 grid grid-cols-[auto_1fr] items-center gap-4">
            <div className="grid size-24 place-items-center rounded-full bg-[conic-gradient(#be123c_284deg,#e5e7eb_0deg)]">
              <div className="grid size-16 place-items-center rounded-full bg-white">
                <span className="text-2xl font-semibold text-slate-950">79</span>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <p>
                <strong className="text-slate-950">8</strong> clauses flagged
              </p>
              <p>
                Highest-risk category: <strong className="text-slate-950">Broker fees</strong>
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {["Who receives the broker fee?", "Can the rent increase be capped?", "What happens if a roommate leaves?"].map(
              (question) => (
                <div key={question} className="flex gap-3 rounded-[8px] bg-slate-50 p-3 text-sm text-slate-700">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal-700" />
                  <span>{question}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MarketPoint({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-[8px] border border-white/10 bg-white/8 p-5">
      <div className="mb-4 grid size-10 place-items-center rounded-[8px] bg-white/10 text-teal-100">
        {icon}
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
    </article>
  );
}
