import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clipboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CheckPage() {
  const navigate = useNavigate();
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUpiId(text.trim());
    } catch {
      // clipboard not available
    }
  };

  const handleCheck = () => {
    if (!upiId.trim()) return;
    const params = new URLSearchParams({ upi: upiId.trim() });
    if (amount) params.set("amount", amount);
    navigate(`/result?${params.toString()}`);
  };

  const isValid = upiId.trim().length > 2;

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12">
        <button onClick={() => navigate(-1)} className="mb-6 text-muted-foreground">
          <ArrowLeft size={24} />
        </button>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display font-bold text-xl text-foreground mb-1">
            Check UPI ID
          </h1>
          <p className="text-sm text-muted-foreground font-body mb-8">
            Enter a UPI ID or phone number to verify
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div>
            <label className="text-xs font-display font-semibold text-muted-foreground mb-2 block">
              UPI ID / Phone Number
            </label>
            <div className="relative">
              <Input
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="example@upi or 9876543210"
                className="h-14 text-base pr-12 font-body rounded-xl border-2 focus:border-primary"
              />
              <button
                onClick={handlePaste}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Clipboard size={18} />
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-display font-semibold text-muted-foreground mb-2 block">
              Amount (Optional)
            </label>
            <Input
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
              placeholder="₹ 0"
              type="text"
              inputMode="numeric"
              className="h-14 text-base font-body rounded-xl border-2 focus:border-primary"
            />
          </div>

          <div className="pt-4">
            <Button
              onClick={handleCheck}
              disabled={!isValid}
              className="w-full h-14 rounded-xl font-display font-bold text-base"
            >
              Analyze Risk
            </Button>
          </div>

          <div className="bg-muted rounded-xl p-4 mt-4">
            <p className="text-xs text-muted-foreground font-body leading-relaxed">
              <strong className="font-display">Try these demo IDs:</strong><br />
              fraud@ybl • scammer123@paytm • fakepolicecall@oksbi • safe.user@upi
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
