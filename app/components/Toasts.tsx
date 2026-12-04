"use client";

// The small toast message shown after adding or
// removing a product ("Added to Cart" etc.).

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCartStore } from "../../lib/store";

export default function Toasts() {
  const toast = useCartStore((state) => state.toast);

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2">
      <AnimatePresence>
        {toast !== "" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
              <Check size={13} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
