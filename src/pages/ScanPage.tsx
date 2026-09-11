import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ScanLine, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DEMO_QR_UPIS = ["fraud@ybl", "scammer123@paytm", "safe.merchant@upi", "quickmoney@paytm"];

export default function ScanPage() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);

  const handleSimulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const randomUpi = DEMO_QR_UPIS[Math.floor(Math.random() * DEMO_QR_UPIS.length)];
      navigate(`/result?upi=${encodeURIComponent(randomUpi)}&method=qr`);
    }, 2000);
  };

  const [manualUpi, setManualUpi] = useState("");

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12">
        <button onClick={() => navigate(-1)} className="mb-6 text-muted-foreground">
          <ArrowLeft size={24} />
        </button>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display font-bold text-xl text-foreground mb-1">
            Scan QR Code
          </h1>
          <p className="text-sm text-muted-foreground font-body mb-8">
            Scan a payment QR to verify the recipient
          </p>
        </motion.div>

        {/* Simulated Scanner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square max-w-[280px] mx-auto mb-8 rounded-2xl overflow-hidden bg-foreground/5 border-2 border-dashed border-border"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            {scanning ? (
              <>
                <motion.div
                  animate={{ y: [-40, 40, -40] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-48 h-0.5 bg-safe rounded-full shadow-lg shadow-safe/50"
                />
                <p className="text-sm text-muted-foreground font-body animate-pulse-scan">
                  Scanning...
                </p>
              </>
            ) : (
              <>
                <Camera size={48} className="text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground font-body text-center px-8">
                  Camera access simulated for demo
                </p>
              </>
            )}
          </div>

          {/* Corner markers */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />
        </motion.div>

        <Button
          onClick={handleSimulateScan}
          disabled={scanning}
          className="w-full h-14 rounded-xl font-display font-bold text-base gap-2 mb-6"
        >
          <ScanLine size={20} />
          {scanning ? "Scanning..." : "Simulate QR Scan"}
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-background px-3 text-xs text-muted-foreground font-body">
              or enter manually
            </span>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Input
            value={manualUpi}
            onChange={(e) => setManualUpi(e.target.value)}
            placeholder="UPI ID from QR"
            className="h-12 rounded-xl font-body"
          />
          <Button
            onClick={() => {
              if (manualUpi.trim()) {
                navigate(`/result?upi=${encodeURIComponent(manualUpi.trim())}&method=qr`);
              }
            }}
            disabled={!manualUpi.trim()}
            className="h-12 rounded-xl px-6 font-display font-semibold"
          >
            Check
          </Button>
        </div>
      </div>
    </div>
  );
}
