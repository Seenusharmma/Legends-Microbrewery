"use client";

import { AnimatePresence, motion } from "framer-motion";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={onClose}
          ></div>
          <motion.div
            className="glass-panel relative z-10 p-12 rounded-2xl text-center space-y-6 border border-[#D4AF37] shadow-[0_0_100px_rgba(212,175,55,0.2)]"
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-20 h-20 gold-gradient-bg rounded-full mx-auto flex items-center justify-center text-[#2D2824]">
              <span
                className="material-symbols-outlined text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
            </div>
            <div className="space-y-2">
              <h2 className="font-headline-md text-2xl text-[#D4AF37]">
                Thanks for connecting with Legends Microbrewery 🍻
              </h2>
              <p className="font-body-md text-stone-400">
                Your feedback is the vital ingredient in our pursuit of brewing
                excellence. We look forward to serving you again.
              </p>
            </div>
            <button
              onClick={onClose}
              className="font-label-sm text-[#D4AF37] border border-[#D4AF37]/40 px-6 py-2 rounded-full uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-colors"
            >
              Return to Lounge
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
