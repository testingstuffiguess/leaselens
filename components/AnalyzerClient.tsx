"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  BadgeDollarSign,
  CheckCircle2,
  Clipboard,
  Copy,
  FileText,
  Loader2,
  LockKeyhole,
  Scale,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Trash2
} from "lucide-react";
import {
  analyzeLeaseText,
  type ClauseMatch,
  type LeaseAnalysis,
  type RiskLevel
} from "@/lib/analyzeLease";
import { SAMPLE_LEASE_TEXT } from "@/lib/sampleLease";

const riskStyles: Record<
  RiskLevel,
  {
    badge: string;
    panel: string;
    score: string;
    dot: string;
    label: string;
  }
> = {
  Low: {
    badge: "border-teal-200 bg-teal-50 text-teal-800",
    panel: "border-teal-200 bg-teal-50/70",
    score: "#0f766e",
    dot: "bg-teal-600",
    label: "Low risk"
  },
  Medium: {
    badge: "border-amber-200 bg-amber-50 text-amber-800",
    panel: "border-amber-200 bg-amber-50/70",
    score: "#b45309",
    dot: "bg-amber-600",
    label: "Medium risk"
  },
  High: {
    badge: "border-rose-200 bg-rose-50 text-rose-800",
    panel: "border-rose-200 bg-rose-50/70",
    score: "#be123c",
    dot: "bg-rose-600",
    label: "High risk"
  }
};

export function AnalyzerClient() {
  const searchParams = useSearchParams();
  const loadedSampleFromUrl = useRef(false);
  const [leaseText, setLeaseText] = useState("");
  const [analysis, setAnalysis] = useState<LeaseAnalysis | null>(null);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);
  const characterCount = leaseText.trim().length;

  useEffect(() => {
    if (searchParams.get("sample") === "true" && !loadedSampleFromUrl.current) {
      loadedSampleFromUrl.current = true;
      setLeaseText(SAMPLE_LEASE_TEXT);
      setAnalysis(analyzeLeaseText(SAMPLE_LEASE_TEXT));
      setHasAnalyzed(true);
    }
  }, [searchParams]);

  const copiedQuestions = useMemo(() => {
    if (!analysis?.topQuestions.length) {
      return "";
    }

    return analysis.topQuestions
      .map((question, index) => `${index + 1}. ${question}`)
      .join("\n");
  }, [analysis]);

  function analyzeCurrentLease() {
    if (!leaseText.trim()) {
      return;
    }

    setCopied(false);
    setIsAnalyzing(true);

    window.setTimeout(() => {
      setAnalysis(analyzeLeaseText(leaseText));
      setHasAnalyzed(true);
      setIsAnalyzing(false);
    }, 420);
  }

  function loadSampleLease() {
    setLeaseText(SAMPLE_LEASE_TEXT);
    setAnalysis(null);
    setHasAnalyzed(false);
    setCopied(false);
  }

  function clearLease() {
    setLeaseText("");
    setAnalysis(null);
    setHasAnalyzed(false);
    setCopied(false);
  }

  async function copyQuestions() {
    if (!copiedQuestions) {
      return;
    }

    try {
      await navigator.clipboard.writeText(copiedQuestions);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="bg-[linear-gradient(180deg,#f7f8fb_0%,#ffffff_34rem)]">
      <section className="container-shell py-8 lg:py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-[8px] border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">
              <LockKeyhole aria-hidden="true" className="size-4" />
              Local browser analysis
            </p>
            <h1 className="text-3xl font-semibold text-slate-950 md:text-4xl">
              Lease analyzer
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Review dense lease language, surface common renter risks, and leave with clearer questions before signing.
            </p>
          </div>
          <div className="grid max-w-xl gap-3 lg:min-w-[440px]">
            <p
              id="privacy-copy"
              className="rounded-[8px] border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600 shadow-line"
            >
              Your lease text is analyzed locally in this browser and is not uploaded to a server.
            </p>
            <p className="flex gap-3 rounded-[8px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-900 shadow-line">
              <Scale aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              LeaseLens is an educational tool, not legal advice.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(420px,0.86fr)_minmax(560px,1.14fr)] lg:items-start">
          <section
            aria-labelledby="lease-input-title"
            className="rounded-[8px] border border-slate-200 bg-white shadow-soft lg:sticky lg:top-24"
          >
            <div className="border-b border-slate-200 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 id="lease-input-title" className="text-base font-semibold text-slate-950">
                    Lease document
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Paste the language you want reviewed.
                  </p>
                </div>
                <span className="rounded-[8px] bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-slate-600">
                  Private
                </span>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <label htmlFor="lease-text" className="block text-sm font-semibold text-slate-800">
                Lease text
              </label>
              <textarea
                id="lease-text"
                aria-describedby="privacy-copy"
                value={leaseText}
                onChange={(event) => setLeaseText(event.target.value)}
                placeholder="Paste lease text here."
                className="focus-ring min-h-[420px] w-full resize-y rounded-[8px] border border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800 shadow-inner outline-none transition placeholder:text-slate-400 focus:border-teal-700 focus:bg-white lg:h-[calc(100vh-26rem)] lg:min-h-[440px] lg:max-h-[660px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span>{characterCount.toLocaleString()} characters</span>
                <span>12 risk categories</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
                <button
                  type="button"
                  onClick={analyzeCurrentLease}
                  disabled={isAnalyzing || !leaseText.trim()}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-[8px] bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {isAnalyzing ? (
                    <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                  ) : (
                    <SearchCheck aria-hidden="true" className="size-4" />
                  )}
                  Analyze Lease
                </button>
                <button
                  type="button"
                  onClick={loadSampleLease}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-[8px] border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-teal-300 hover:bg-teal-50"
                >
                  <Clipboard aria-hidden="true" className="size-4" />
                  Load Sample Lease
                </button>
                <button
                  type="button"
                  onClick={clearLease}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-[8px] border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-800"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                  Clear
                </button>
              </div>
            </div>
          </section>

          <section aria-labelledby="analysis-results-title" className="space-y-5">
            <div className="flex flex-col gap-4 rounded-[8px] border border-slate-200 bg-white p-5 shadow-line sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="analysis-results-title" className="text-base font-semibold text-slate-950">
                  Analysis results
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Structured summary, risk badges, and clause-level follow-up questions.
                </p>
              </div>
              <button
                type="button"
                onClick={copyQuestions}
                disabled={!analysis?.topQuestions.length}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-[8px] border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? (
                  <CheckCircle2 aria-hidden="true" className="size-4 text-teal-700" />
                ) : (
                  <Copy aria-hidden="true" className="size-4" />
                )}
                {copied ? "Copied" : "Copy questions"}
              </button>
            </div>

            {isAnalyzing ? <LoadingState /> : null}
            {!isAnalyzing && !hasAnalyzed ? <EmptyState /> : null}
            {!isAnalyzing && hasAnalyzed && analysis ? (
              <ResultsDashboard analysis={analysis} />
            ) : null}
          </section>
        </div>
      </section>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="grid min-h-[560px] place-items-center rounded-[8px] border border-slate-200 bg-white p-8 text-center shadow-line">
      <div>
        <span className="mx-auto mb-5 grid size-14 place-items-center rounded-[8px] bg-teal-50 text-teal-700">
          <Loader2 aria-hidden="true" className="size-7 animate-spin" />
        </span>
        <h3 className="text-lg font-semibold text-slate-950">Scanning lease language</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          Checking for fees, renewal terms, deposits, guarantor language, and other common student-renter friction points.
        </p>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="grid min-h-[560px] place-items-center rounded-[8px] border border-dashed border-slate-300 bg-white p-8 text-center">
      <div>
        <span className="mx-auto mb-5 grid size-14 place-items-center rounded-[8px] bg-slate-100 text-slate-700">
          <FileText aria-hidden="true" className="size-7" />
        </span>
        <h3 className="text-lg font-semibold text-slate-950">Ready when you are</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          Add lease text on the left, then run the analyzer to see a risk dashboard and question list.
        </p>
      </div>
    </div>
  );
}

function ResultsDashboard({ analysis }: { analysis: LeaseAnalysis }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-line md:col-span-2">
          <div className="flex items-center gap-5">
            <RiskDial score={analysis.riskScore} level={analysis.riskLevel} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-slate-500">Risk score</p>
                <span
                  className={`inline-flex items-center gap-2 rounded-[8px] border px-2.5 py-1 text-xs font-semibold ${riskStyles[analysis.riskLevel].badge}`}
                >
                  <span className={`size-2 rounded-full ${riskStyles[analysis.riskLevel].dot}`} />
                  {riskStyles[analysis.riskLevel].label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-semibold text-slate-950">
                {analysis.riskScore}/100
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A higher score means more clauses deserve follow-up before signing.
              </p>
            </div>
          </div>
        </div>
        <MetricCard
          icon={<ShieldAlert aria-hidden="true" className="size-5" />}
          label="Clauses flagged"
          value={analysis.clausesFlagged.toString()}
        />
        <MetricCard
          icon={<BadgeDollarSign aria-hidden="true" className="size-5" />}
          label="Highest-risk category"
          value={analysis.highestRiskCategory}
        />
      </div>

      <div className={`rounded-[8px] border p-5 ${riskStyles[analysis.riskLevel].panel}`}>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles aria-hidden="true" className="size-5 text-slate-700" />
          <h3 className="font-semibold text-slate-950">Top questions to ask</h3>
        </div>
        <ol className="space-y-3">
          {analysis.topQuestions.map((question) => (
            <li key={question} className="flex gap-3 text-sm leading-6 text-slate-700">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-slate-900" />
              <span>{question}</span>
            </li>
          ))}
        </ol>
      </div>

      {analysis.matches.length > 0 ? (
        <div className="space-y-4">
          {analysis.matches.map((match) => (
            <ClauseCard key={match.id} match={match} />
          ))}
        </div>
      ) : (
        <div className="rounded-[8px] border border-teal-200 bg-teal-50 p-5 text-sm leading-6 text-teal-900">
          No common risk categories were detected by the current rule set. Read the lease carefully and consider asking a tenant organization or attorney about anything unclear.
        </div>
      )}
    </div>
  );
}

function RiskDial({ score, level }: { score: number; level: RiskLevel }) {
  const color = riskStyles[level].score;

  return (
    <div
      aria-label={`Risk score ${score} out of 100`}
      className="grid size-28 shrink-0 place-items-center rounded-full"
      style={{
        background: `conic-gradient(${color} ${score * 3.6}deg, #e5e7eb 0deg)`
      }}
    >
      <div className="grid size-20 place-items-center rounded-full bg-white shadow-inner">
        <span className="text-3xl font-semibold text-slate-950">{score}</span>
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-line">
      <div className="mb-4 grid size-10 place-items-center rounded-[8px] bg-slate-100 text-teal-700">
        {icon}
      </div>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 break-words text-xl font-semibold leading-7 text-slate-950">
        {value}
      </p>
    </div>
  );
}

function ClauseCard({ match }: { match: ClauseMatch }) {
  return (
    <article className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-line">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{match.category}</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-950">
            {match.explanation}
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-[8px] border px-3 py-1 text-sm font-semibold ${riskStyles[match.riskLevel].badge}`}
        >
          <span className={`size-2 rounded-full ${riskStyles[match.riskLevel].dot}`} />
          {riskStyles[match.riskLevel].label}
        </span>
      </div>

      <blockquote className="mt-4 border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
        <span className="mb-1 block text-xs font-semibold uppercase text-slate-500">
          Matched language
        </span>
        {match.excerpt}
      </blockquote>

      <div className="mt-4">
        <p className="mb-2 text-sm font-semibold text-slate-900">
          Questions before signing
        </p>
        <ul className="space-y-2">
          {match.questions.map((question) => (
            <li key={question} className="flex gap-2 text-sm leading-6 text-slate-600">
              <AlertTriangle aria-hidden="true" className="mt-1 size-4 shrink-0 text-amber-600" />
              <span>{question}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
