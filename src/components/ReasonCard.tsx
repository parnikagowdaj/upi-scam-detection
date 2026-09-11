import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

interface ReasonCardProps {
  reason: string;
  index: number;
  level: "safe" | "medium" | "high";
}

export function ReasonCard({ reason, index, level }: ReasonCardProps) {
  const Icon = level === "safe" ? CheckCircle : level === "high" ? AlertTriangle : Info;
  const iconColor = level === "safe" ? "text-safe" : level === "medium" ? "text-warning" : "text-danger";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 + index * 0.1 }}
      className="flex items-start gap-3 p-3 rounded-lg bg-card border"
    >
      <Icon size={18} className={`${iconColor} mt-0.5 shrink-0`} />
      <span className="text-sm font-body text-foreground">{reason}</span>
    </motion.div>
  );
}
