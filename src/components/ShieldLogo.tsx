import { Shield } from "lucide-react";
import { motion } from "framer-motion";

export function ShieldLogo({ size = 32 }: { size?: number }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="inline-flex items-center gap-2"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-lg" />
        <Shield size={size} className="relative text-primary" strokeWidth={2.5} />
      </div>
      <span className="font-display font-bold text-primary tracking-tight">
        UPI Shield
      </span>
    </motion.div>
  );
}
