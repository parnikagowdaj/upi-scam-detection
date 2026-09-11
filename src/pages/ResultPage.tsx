import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RiskGauge } from "@/components/RiskGauge";
import { ReasonCard } from "@/components/ReasonCard";
import { analyzeRisk } from "@/lib/riskEngine";
import { addToHistory } from "@/lib/history";
import { RiskResult } from "@/lib/types";

export default function ResultPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [result, setResult] = useState<RiskResult | null>(null);
  const [scanning, setScanning] = useState(true);

  const upiId = searchParams.get("upi") || "";
  const amount = searchParams.get("amount");
  const method = (searchParams.get("method") as "manual" | "qr") || "manual";

  useEffect(() => {
    if (!upiId) {
      navigate("/");
      return;
    }

    // Simulate scanning delay
    const timer = setTimeout(() => {
      const r = analyzeRisk(upiId, amount ? parseInt(amount) : undefined);
      setResult(r);
      setScanning(false);
      addToHistory({
        upiId: r.upiId,
        score: r.score,
        level: r.level,
        method,
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [upiId, amount, method, navigate]);

  if (scanning) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-5">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6"
        >
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-primary" />
          </div>
        </motion.div>
        <h2 className="font-display font-bold text-lg text-foreground">Analyzing...</h2>
        <p className="text-sm text-muted-foreground font-body mt-2">Checking scam databases</p>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12">
        <button onClick={() => navigate(-1)} className="mb-6 text-muted-foreground">
          <ArrowLeft size={24} />
        </button>

        <div className="text-center mb-2">
          <p className="text-sm text-muted-foreground font-body">Results for</p>
          <p className="font-display font-bold text-foreground">{result.upiId}</p>
          {result.recipientName && (
            <p className="text-xs text-muted-foreground font-body mt-1">{result.recipientName}</p>
          )}
        </div>

        <div className="py-6">
          <RiskGauge score={result.score} level={result.level} />
        </div>

        <div className="space-y-2 mb-6">
          <h3 className="font-display font-semibold text-sm text-foreground mb-3">Analysis Details</h3>
          {result.reasons.map((reason, i) => (
            <ReasonCard key={i} reason={reason} index={i} level={result.level} />
          ))}
        </div>

        <div className="space-y-3">
          {result.level !== "safe" && (
            <Button
              onClick={() => navigate(`/report?upi=${result.upiId}`)}
              variant="outline"
              className="w-full h-12 rounded-xl font-display font-semibold gap-2 border-danger text-danger hover:bg-danger-muted"
            >
              <Flag size={16} />
              Report This Account
            </Button>
          )}
          <Button
            onClick={() => navigate("/check")}
            variant="outline"
            className="w-full h-12 rounded-xl font-display font-semibold"
          >
            Check Another
          </Button>
        </div>
      </div>
    </div>
  );
}
