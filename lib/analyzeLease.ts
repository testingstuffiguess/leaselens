export type RiskLevel = "Low" | "Medium" | "High";

export type LeaseRiskCategory =
  | "Broker fees"
  | "Security deposit"
  | "Guarantor"
  | "Subletting"
  | "Renewal"
  | "Late fees"
  | "Rent increases"
  | "Maintenance responsibility"
  | "Early termination"
  | "Utilities"
  | "Renter's insurance"
  | "No pets";

export interface ClauseMatch {
  id: string;
  category: LeaseRiskCategory;
  riskLevel: RiskLevel;
  excerpt: string;
  explanation: string;
  questions: string[];
}

export interface LeaseAnalysis {
  riskScore: number;
  riskLevel: RiskLevel;
  clausesFlagged: number;
  highestRiskCategory: string;
  topQuestions: string[];
  matches: ClauseMatch[];
}

interface Rule {
  id: string;
  category: LeaseRiskCategory;
  riskLevel: RiskLevel;
  patterns: RegExp[];
  explanation: string;
  questions: string[];
}

const rules: Rule[] = [
  {
    id: "broker-fees",
    category: "Broker fees",
    riskLevel: "High",
    patterns: [
      /\bbroker(?:age)? fee\b/i,
      /\b15%\s+of\s+the\s+annual\s+rent\b/i,
      /\bnon-refundable\b[^.]{0,100}\bfee\b/i
    ],
    explanation:
      "Broker fees can add a large upfront cost and may be difficult to recover after signing.",
    questions: [
      "Who receives the broker fee, and is it refundable if move-in is delayed?",
      "Is the fee required by the landlord, broker, or listing platform?",
      "Can the total upfront cost be itemized before signing?"
    ]
  },
  {
    id: "security-deposit",
    category: "Security deposit",
    riskLevel: "Medium",
    patterns: [
      /\bsecurity deposit\b/i,
      /\btwo months'? rent\b/i,
      /\bdeposit return\b/i,
      /\bordinary wear\b/i
    ],
    explanation:
      "Deposit language matters because it controls how much cash is due upfront and what deductions may be taken after move-out.",
    questions: [
      "How much is the deposit, and when will it be returned after move-out?",
      "Which deductions are allowed, and will you receive an itemized statement?",
      "Does the deposit amount follow local rules for this apartment?"
    ]
  },
  {
    id: "guarantor",
    category: "Guarantor",
    riskLevel: "High",
    patterns: [
      /\bguarantor\b/i,
      /\bjointly and severally liable\b/i,
      /\b80\s*(?:times|x)\b/i,
      /\bliable\b[^.]{0,120}\bextensions?\b/i
    ],
    explanation:
      "Guarantor clauses can make a parent or sponsor responsible for rent, fees, and damages beyond the initial lease term.",
    questions: [
      "Exactly which charges is the guarantor responsible for?",
      "Does the guaranty continue into renewals or extensions?",
      "Is there an alternative to a guarantor, such as a larger deposit or approved third-party service?"
    ]
  },
  {
    id: "subletting",
    category: "Subletting",
    riskLevel: "Medium",
    patterns: [
      /\bsublett?ing\b/i,
      /\bsublet\b/i,
      /\bassignment\b/i,
      /\broommate replacement\b/i,
      /\bprior written consent\b/i
    ],
    explanation:
      "Strict sublet or assignment language can make study abroad, internships, roommate changes, or early moves harder.",
    questions: [
      "What is the exact process for requesting a sublet or roommate replacement?",
      "Can the landlord deny a qualified replacement, and on what grounds?",
      "Are there review, application, or administrative fees for subletting?"
    ]
  },
  {
    id: "renewal",
    category: "Renewal",
    riskLevel: "Medium",
    patterns: [
      /\brenewal\b/i,
      /\bextend(?:ed|s|ing)?\b[^.]{0,80}\blease\b/i,
      /\bno later than\s+\d+\s+days\b/i,
      /\bmarket conditions\b/i
    ],
    explanation:
      "Renewal terms affect whether you can stay, how much notice you get, and whether the rent can change quickly.",
    questions: [
      "When will renewal terms be offered in writing?",
      "How much notice must you give if you do not renew?",
      "Are rent changes capped or tied to a specific formula?"
    ]
  },
  {
    id: "late-fees",
    category: "Late fees",
    riskLevel: "Medium",
    patterns: [
      /\blate fee\b/i,
      /\bmore than\s+\w+\s+days after\b/i,
      /\b\$\d+\s*(?:plus|per day)\b/i,
      /\breturned payments?\b/i
    ],
    explanation:
      "Late fee clauses can turn a short payment delay into a larger balance, especially when daily charges stack up.",
    questions: [
      "What grace period applies before late fees begin?",
      "Is there a maximum late fee for one missed payment?",
      "Can automatic payment delays trigger the same fee?"
    ]
  },
  {
    id: "rent-increases",
    category: "Rent increases",
    riskLevel: "High",
    patterns: [
      /\brent may increase\b/i,
      /\bincrease by up to\s+\d+%/i,
      /\bmarket rent\b/i,
      /\boperating costs rise\b/i
    ],
    explanation:
      "Rent increase language can affect whether the apartment remains affordable after the first term.",
    questions: [
      "What is the largest possible rent increase at renewal?",
      "Will the landlord provide the new rent in writing before your decision deadline?",
      "Are increases limited by local law or building program rules?"
    ]
  },
  {
    id: "maintenance",
    category: "Maintenance responsibility",
    riskLevel: "Medium",
    patterns: [
      /\btenant is responsible for\b[^.]{0,160}\bmaintenance\b/i,
      /\brepair under\s+\$\d+/i,
      /\bclogged drains\b/i,
      /\bpest prevention\b/i,
      /\bHVAC filters\b/i
    ],
    explanation:
      "Maintenance clauses can shift routine repair costs to students, even when the issue may feel like normal building upkeep.",
    questions: [
      "Which repairs are the tenant's responsibility versus the landlord's?",
      "Is there a dollar limit for tenant-paid repairs?",
      "How should urgent issues like leaks, heat, or unsafe conditions be reported?"
    ]
  },
  {
    id: "early-termination",
    category: "Early termination",
    riskLevel: "High",
    patterns: [
      /\bearly termination\b/i,
      /\bvacates? early\b/i,
      /\bresponsible for rent through the end\b/i,
      /\breletting fees?\b/i,
      /\badvertising expenses?\b/i
    ],
    explanation:
      "Early termination terms can leave you paying rent and fees even after moving out.",
    questions: [
      "What happens financially if you need to leave before the lease ends?",
      "Can you find a replacement tenant to reduce what you owe?",
      "Which fees apply in addition to unpaid rent?"
    ]
  },
  {
    id: "utilities",
    category: "Utilities",
    riskLevel: "Medium",
    patterns: [
      /\butilities\b/i,
      /\belectricity\b/i,
      /\bgas\b/i,
      /\bwater charges?\b/i,
      /\bsetup fees?\b/i,
      /\bshared utility charges?\b/i
    ],
    explanation:
      "Utility clauses determine what is included in rent and what can show up as a separate monthly bill.",
    questions: [
      "Which utilities are included in rent and which are billed separately?",
      "Are shared utilities metered, estimated, or divided by unit?",
      "Can you see recent average utility costs for the apartment?"
    ]
  },
  {
    id: "renters-insurance",
    category: "Renter's insurance",
    riskLevel: "Low",
    patterns: [
      /\brenter'?s insurance\b/i,
      /\bliability coverage\b/i,
      /\binterested party\b/i,
      /\bproof of insurance\b/i
    ],
    explanation:
      "Insurance requirements are common, but they still add a recurring cost and may have coverage rules to confirm.",
    questions: [
      "What coverage amount is required?",
      "When is proof of insurance due?",
      "Are there specific policy endorsements or named parties required?"
    ]
  },
  {
    id: "no-pets",
    category: "No pets",
    riskLevel: "Low",
    patterns: [
      /\bno pets?\b/i,
      /\bunauthorized pets?\b/i,
      /\bvisiting animals?\b/i,
      /\bpet fee\b/i
    ],
    explanation:
      "Pet restrictions can create fees or lease issues if you have a pet, foster an animal, or expect visiting animals.",
    questions: [
      "Are any pets, emotional support animals, or visiting animals handled under a separate policy?",
      "What fees or cleaning charges apply if a pet is approved?",
      "What written approval is needed before bringing an animal into the apartment?"
    ]
  }
];

const riskWeight: Record<RiskLevel, number> = {
  Low: 6,
  Medium: 11,
  High: 18
};

const riskRank: Record<RiskLevel, number> = {
  Low: 1,
  Medium: 2,
  High: 3
};

export function analyzeLeaseText(leaseText: string): LeaseAnalysis {
  const trimmedText = leaseText.trim();

  if (!trimmedText) {
    return {
      riskScore: 0,
      riskLevel: "Low",
      clausesFlagged: 0,
      highestRiskCategory: "No lease text analyzed",
      topQuestions: [],
      matches: []
    };
  }

  const matches = rules
    .map((rule) => matchRule(rule, leaseText))
    .filter((match): match is ClauseMatch => Boolean(match));

  const score = calculateRiskScore(matches);

  return {
    riskScore: score,
    riskLevel: scoreToLevel(score),
    clausesFlagged: matches.length,
    highestRiskCategory: getHighestRiskCategory(matches),
    topQuestions: getTopQuestions(matches),
    matches
  };
}

function matchRule(rule: Rule, text: string): ClauseMatch | null {
  for (const pattern of rule.patterns) {
    const match = pattern.exec(text);

    if (match?.index !== undefined) {
      return {
        id: rule.id,
        category: rule.category,
        riskLevel: rule.riskLevel,
        excerpt: extractExcerpt(text, match.index, match[0].length),
        explanation: rule.explanation,
        questions: rule.questions
      };
    }
  }

  return null;
}

function extractExcerpt(text: string, index: number, matchLength: number) {
  const start = Math.max(0, index - 130);
  const end = Math.min(text.length, index + matchLength + 190);
  const prefix = start > 0 ? "..." : "";
  const suffix = end < text.length ? "..." : "";

  return `${prefix}${text.slice(start, end).replace(/\s+/g, " ").trim()}${suffix}`;
}

function calculateRiskScore(matches: ClauseMatch[]) {
  if (matches.length === 0) {
    return 8;
  }

  const weightedTotal = matches.reduce(
    (total, match) => total + riskWeight[match.riskLevel],
    0
  );
  const breadthPenalty = Math.min(16, matches.length * 2);

  return Math.min(100, Math.round(weightedTotal + breadthPenalty));
}

function scoreToLevel(score: number): RiskLevel {
  if (score >= 70) {
    return "High";
  }

  if (score >= 35) {
    return "Medium";
  }

  return "Low";
}

function getHighestRiskCategory(matches: ClauseMatch[]) {
  if (matches.length === 0) {
    return "No common risk categories detected";
  }

  const [highest] = [...matches].sort((a, b) => {
    const levelDifference = riskRank[b.riskLevel] - riskRank[a.riskLevel];
    return levelDifference || a.category.localeCompare(b.category);
  });

  return highest.category;
}

function getTopQuestions(matches: ClauseMatch[]) {
  if (matches.length === 0) {
    return [
      "Which costs are due before move-in, and which costs are recurring?",
      "What happens if you need to move out, sublet, or change roommates?",
      "Which responsibilities belong to the landlord versus the tenant?"
    ];
  }

  return [...matches]
    .sort((a, b) => riskRank[b.riskLevel] - riskRank[a.riskLevel])
    .flatMap((match) => match.questions)
    .filter((question, index, allQuestions) => allQuestions.indexOf(question) === index)
    .slice(0, 3);
}
