import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";

interface RiskGaugeProps {
  score: number;
  level: "safe" | "medium" | "high";
}

export function RiskGauge({ score, level }: RiskGaugeProps) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  const colorClass = level === "safe" ? "text-safe" : level === "medium" ? "text-warning" : "text-danger";
  const strokeColor = level === "safe" ? "hsl(var(--safe))" : level === "medium" ? "hsl(var(--warning))" : "hsl(var(--danger))";
  const bgClass = level === "safe" ? "bg-safe-muted" : level === "medium" ? "bg-warning-muted" : "bg-danger-muted";
  const label = level === "safe" ? "Safe Transaction" : level === "medium" ? "Medium Risk" : "High Risk – Possible Scam";
  const Icon = level === "safe" ? ShieldCheck : level === "medium" ? ShieldAlert : ShieldX;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-4"
    >
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="8"
          />
          <motion.circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={`text-3xl font-display font-bold ${colorClass}`}
          >
            {score}%
          </motion.span>
          <span className="text-xs text-muted-foreground font-body">Risk Score</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${bgClass}`}
      >
        <Icon size={18} className={colorClass} />
        <span className={`font-display font-semibold text-sm ${colorClass}`}>{label}</span>
      </motion.div>
    </motion.div>
  );
}
