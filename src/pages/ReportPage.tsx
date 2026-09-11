import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { addUserReport, getScamTypes } from "@/lib/riskEngine";
import { toast } from "sonner";

export default function ReportPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [upiId, setUpiId] = useState(searchParams.get("upi") || "");
  const [scamType, setScamType] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!upiId.trim() || !scamType) return;
    addUserReport(upiId.trim(), scamType);
    setSubmitted(true);
    toast.success("Report submitted successfully!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-5 pb-20">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 rounded-full bg-safe-muted flex items-center justify-center mb-6"
        >
          <CheckCircle size={40} className="text-safe" />
        </motion.div>
        <h2 className="font-display font-bold text-xl text-foreground mb-2">Report Submitted</h2>
        <p className="text-sm text-muted-foreground font-body text-center mb-8">
          Thank you for helping keep the community safe. Your report has been recorded.
        </p>
        <Button onClick={() => navigate("/")} className="rounded-xl font-display font-semibold h-12 px-8">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12">
        <button onClick={() => navigate(-1)} className="mb-6 text-muted-foreground">
          <ArrowLeft size={24} />
        </button>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display font-bold text-xl text-foreground mb-1">Report Scam</h1>
          <p className="text-sm text-muted-foreground font-body mb-8">
            Help protect others by reporting fraudulent UPI accounts
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-5"
        >
          <div>
            <label className="text-xs font-display font-semibold text-muted-foreground mb-2 block">
              Scammer's UPI ID *
            </label>
            <Input
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@upi"
              className="h-14 text-base font-body rounded-xl border-2 focus:border-primary"
            />
          </div>

          <div>
            <label className="text-xs font-display font-semibold text-muted-foreground mb-2 block">
              Scam Type *
            </label>
            <div className="grid grid-cols-2 gap-2">
              {getScamTypes().map((type) => (
                <button
                  key={type}
                  onClick={() => setScamType(type)}
                  className={`p-3 rounded-xl text-sm font-body text-left border-2 transition-colors ${
                    scamType === type
                      ? "border-primary bg-primary/5 text-primary font-semibold"
                      : "border-border bg-card text-foreground hover:border-muted-foreground/30"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-display font-semibold text-muted-foreground mb-2 block">
              Description (Optional)
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened..."
              className="min-h-[100px] font-body rounded-xl border-2 focus:border-primary resize-none"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!upiId.trim() || !scamType}
            className="w-full h-14 rounded-xl font-display font-bold text-base bg-danger hover:bg-danger/90"
          >
            Submit Report
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
