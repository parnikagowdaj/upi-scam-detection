import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Trash2 } from "lucide-react";
import { getHistory } from "@/lib/history";
import { HistoryEntry } from "@/lib/types";

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history] = useState<HistoryEntry[]>(() => getHistory());

  const getLevelColor = (level: string) => {
    if (level === "safe") return "bg-safe";
    if (level === "medium") return "bg-warning";
    return "bg-danger";
  };

  const getLevelLabel = (level: string) => {
    if (level === "safe") return "Safe";
    if (level === "medium") return "Caution";
    return "Danger";
  };

  const getLevelTextColor = (level: string) => {
    if (level === "safe") return "text-safe";
    if (level === "medium") return "text-warning";
    return "text-danger";
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12">
        <button onClick={() => navigate(-1)} className="mb-6 text-muted-foreground">
          <ArrowLeft size={24} />
        </button>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display font-bold text-xl text-foreground mb-1">Activity History</h1>
          <p className="text-sm text-muted-foreground font-body mb-6">
            {history.length} scan{history.length !== 1 ? "s" : ""} recorded
          </p>
        </motion.div>

        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-card border rounded-xl p-8 text-center mt-8"
          >
            <p className="text-muted-foreground font-body text-sm">No scans yet.</p>
            <button
              onClick={() => navigate("/check")}
              className="text-primary font-display font-semibold text-sm mt-3"
            >
              Check your first UPI ID →
            </button>
          </motion.div>
        ) : (
          <div className="space-y-2">
            {history.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/result?upi=${encodeURIComponent(entry.upiId)}&method=${entry.method}`)}
                className="bg-card border rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <div className={`w-3 h-3 rounded-full shrink-0 ${getLevelColor(entry.level)}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-display font-medium truncate text-foreground">{entry.upiId}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xs font-display font-semibold ${getLevelTextColor(entry.level)}`}>
                      {getLevelLabel(entry.level)}
                    </span>
                    <span className="text-xs text-muted-foreground font-body">
                      • {entry.method === "qr" ? "QR" : "Manual"}
                    </span>
                    <span className="text-xs text-muted-foreground font-body">
                      • {new Date(entry.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                </div>
                <span className="text-lg font-display font-bold text-muted-foreground">{entry.score}%</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
