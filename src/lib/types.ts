export interface ScamReport {
  upiId: string;
  reportCount: number;
  scamType: string;
  lastReported: string;
  totalAmountLost: number;
}

export interface RiskResult {
  score: number;
  level: "safe" | "medium" | "high";
  reasons: string[];
  upiId: string;
  recipientName?: string;
  isNewAccount: boolean;
  reportCount: number;
}

export interface HistoryEntry {
  id: string;
  upiId: string;
  score: number;
  level: "safe" | "medium" | "high";
  timestamp: string;
  method: "manual" | "qr";
}

export interface UserReport {
  upiId: string;
  scamType: string;
  description: string;
  amount?: number;
  timestamp: string;
}
