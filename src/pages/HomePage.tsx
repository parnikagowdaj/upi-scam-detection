import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Keyboard, ScanLine, ChevronRight } from "lucide-react";
import { ShieldLogo } from "@/components/ShieldLogo";
import { Button } from "@/components/ui/button";
import { getHistory } from "@/lib/history";
import { HistoryEntry } from "@/lib/types";

export default function HomePage() {
  const navigate = useNavigate();
  const [recentScans] = useState<HistoryEntry[]>(() => getHistory().slice(0, 3));

  const getLevelDot = (level: string) => {
    if (level === "safe") return "bg-safe";
    if (level === "medium") return "bg-warning";
    return "bg-danger";
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <ShieldLogo size={28} />
          <span className="text-primary-foreground/60 text-xs font-body">v1.0 MVP</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center py-6"
        >
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full bg-safe/20 flex items-center justify-center">
              <Shield size={40} className="text-safe" />
            </div>
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-safe/30"
            />
          </div>
          <h1 className="text-primary-foreground font-display font-bold text-lg">
            Protection Active
          </h1>
          <p className="text-primary-foreground/60 text-sm font-body mt-1">
            Verify any UPI ID before you pay
          </p>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="px-5 -mt-5 space-y-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Button
            onClick={() => navigate("/check")}
            className="w-full h-14 bg-card text-foreground border border-border hover:bg-muted justify-start gap-4 rounded-xl shadow-sm"
            variant="ghost"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Keyboard size={20} className="text-primary" />
            </div>
            <div className="flex-1 text-left">
              <span className="font-display font-semibold text-sm block">Enter UPI ID</span>
              <span className="text-xs text-muted-foreground font-body">Check manually</span>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Button
            onClick={() => navigate("/scan")}
            className="w-full h-14 bg-card text-foreground border border-border hover:bg-muted justify-start gap-4 rounded-xl shadow-sm"
            variant="ghost"
          >
            <div className="w-10 h-10 rounded-lg bg-safe/10 flex items-center justify-center">
              <ScanLine size={20} className="text-safe" />
            </div>
            <div className="flex-1 text-left">
              <span className="font-display font-semibold text-sm block">Scan QR Code</span>
              <span className="text-xs text-muted-foreground font-body">Camera scan</span>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </Button>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="px-5 mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-sm text-foreground">Recent Scans</h2>
          {recentScans.length > 0 && (
            <button onClick={() => navigate("/history")} className="text-xs text-muted-foreground font-body">
              View all
            </button>
          )}
        </div>

        {recentScans.length === 0 ? (
          <div className="bg-card border rounded-xl p-6 text-center">
            <p className="text-sm text-muted-foreground font-body">No scans yet. Check a UPI ID to get started.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {recentScans.map((entry) => (
              <div key={entry.id} className="bg-card border rounded-xl p-3 flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${getLevelDot(entry.level)}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-display font-medium truncate">{entry.upiId}</p>
                  <p className="text-xs text-muted-foreground font-body">
                    {new Date(entry.timestamp).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <span className="text-sm font-display font-bold text-muted-foreground">{entry.score}%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
