import { ScamReport, RiskResult } from "./types";

// Mock scam database
const scamDatabase: ScamReport[] = [
  { upiId: "fraud@ybl", reportCount: 12, scamType: "Refund Scam", lastReported: "2026-03-10", totalAmountLost: 145000 },
  { upiId: "scammer123@paytm", reportCount: 8, scamType: "Delivery Scam", lastReported: "2026-03-12", totalAmountLost: 89000 },
  { upiId: "fakepolicecall@oksbi", reportCount: 23, scamType: "Fake Police Scam", lastReported: "2026-03-13", totalAmountLost: 560000 },
  { upiId: "otptrick@ybl", reportCount: 5, scamType: "OTP Scam", lastReported: "2026-03-08", totalAmountLost: 32000 },
  { upiId: "luckydraw@axl", reportCount: 15, scamType: "Lottery Scam", lastReported: "2026-03-11", totalAmountLost: 234000 },
  { upiId: "9876543210@ybl", reportCount: 3, scamType: "Refund Scam", lastReported: "2026-03-09", totalAmountLost: 15000 },
  { upiId: "quickmoney@paytm", reportCount: 7, scamType: "Investment Scam", lastReported: "2026-03-13", totalAmountLost: 450000 },
];

// User-submitted reports (in-memory for MVP)
const userReports: ScamReport[] = [];

export function addUserReport(upiId: string, scamType: string): void {
  const normalized = upiId.toLowerCase().trim();
  const existing = userReports.find((r) => r.upiId === normalized);
  if (existing) {
    existing.reportCount++;
    existing.lastReported = new Date().toISOString();
  } else {
    userReports.push({
      upiId: normalized,
      reportCount: 1,
      scamType,
      lastReported: new Date().toISOString(),
      totalAmountLost: 0,
    });
  }
}

function lookupScamDB(upiId: string): ScamReport | undefined {
  const normalized = upiId.toLowerCase().trim();
  return (
    scamDatabase.find((r) => r.upiId === normalized) ||
    userReports.find((r) => r.upiId === normalized)
  );
}

function isNewAccount(upiId: string): boolean {
  // Simulate: UPI IDs with numbers > 5 digits are "new"
  const digits = upiId.replace(/\D/g, "");
  return digits.length > 5;
}

function isHighAmount(amount?: number): boolean {
  return !!amount && amount > 5000;
}

export function analyzeRisk(upiId: string, amount?: number): RiskResult {
  const normalized = upiId.toLowerCase().trim();
  const report = lookupScamDB(normalized);
  const newAccount = isNewAccount(normalized);
  const highAmount = isHighAmount(amount);

  let score = 0;
  const reasons: string[] = [];

  // Rule 1: Scam database match
  if (report) {
    score += Math.min(report.reportCount * 8, 60);
    reasons.push(`Reported in ${report.reportCount} scam case${report.reportCount > 1 ? "s" : ""} (${report.scamType})`);
    if (report.totalAmountLost > 100000) {
      score += 10;
      reasons.push(`Total ₹${(report.totalAmountLost / 1000).toFixed(0)}K lost by victims`);
    }
  }

  // Rule 2: New account
  if (newAccount) {
    score += 15;
    reasons.push("Account appears to be recently created");
  }

  // Rule 3: High amount + first time
  if (highAmount) {
    score += 10;
    reasons.push(`High transaction amount (₹${amount?.toLocaleString("en-IN")})`);
  }

  // Rule 4: Combined risk
  if (report && newAccount && highAmount) {
    score += 15;
    reasons.push("Multiple risk factors detected simultaneously");
  }

  // No flags
  if (reasons.length === 0) {
    reasons.push("No fraud reports found for this UPI ID");
    reasons.push("Account appears legitimate");
  }

  score = Math.min(score, 100);

  const level: RiskResult["level"] =
    score >= 60 ? "high" : score >= 30 ? "medium" : "safe";

  return {
    score,
    level,
    reasons,
    upiId: normalized,
    recipientName: report ? undefined : generateFakeName(normalized),
    isNewAccount: newAccount,
    reportCount: report?.reportCount ?? 0,
  };
}

function generateFakeName(upiId: string): string {
  const names = ["Rahul Sharma", "Priya Patel", "Amit Kumar", "Sneha Gupta", "Vikram Singh"];
  const index = upiId.length % names.length;
  return names[index];
}

export function getScamTypes(): string[] {
  return [
    "Refund Scam",
    "Delivery Scam",
    "Fake Police Scam",
    "OTP Scam",
    "Lottery Scam",
    "Investment Scam",
    "Job Scam",
    "Other",
  ];
}
