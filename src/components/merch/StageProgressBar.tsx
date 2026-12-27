"use client";

import { motion } from "framer-motion";
import { MERCH_STAGES } from "@/data/merchStudio";
import type { MerchStageNumber } from "@/types/merch";

interface StageProgressBarProps {
  activeStage: MerchStageNumber;
  onSelect: (stage: MerchStageNumber) => void;
}

/**
 * Vintage movie-production 5-stage progress timeline for ABHISARGA MERCH STUDIO.
 * Allows visitors to track the full community journey or jump between chapters.
 */
export function StageProgressBar({ activeStage, onSelect }: StageProgressBarProps) {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <div className="relative overflow-x-auto rounded-sm border border-gold/40 bg-[#180a0d]/90 p-2 shadow-[0_14px_38px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <div className="flex min-w-[600px] items-center justify-between gap-2">
          {MERCH_STAGES.map((stage, idx) => {
            const active = activeStage === stage.num;
            const completed = stage.num < activeStage;
            return (
              <div key={stage.num} className="flex flex-1 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelect(stage.num)}
                  className={`relative flex flex-1 flex-col items-center rounded-[3px] px-3 py-2.5 text-center transition ${
                    active ? "text-charcoal" : "text-champagne/80 hover:text-cream"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="merch-stage-pill"
                      className="absolute inset-0 rounded-[3px] bg-gradient-to-r from-gold via-gold-bright to-gold shadow-[0_0_20px_rgba(242,201,114,0.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative z-10 font-mono text-[9px] font-bold tracking-[0.22em] uppercase ${
                      active ? "text-burgundy" : completed ? "text-gold-bright" : "text-gold/65"
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span className="relative z-10 mt-0.5 text-xs font-bold tracking-wide whitespace-nowrap">
                    {stage.shortTitle}
                  </span>
                  <span
                    className={`relative z-10 text-[9px] ${
                      active ? "text-charcoal/80" : "text-cream/50"
                    }`}
                  >
                    {stage.caption}
                  </span>
                </button>
                {idx < MERCH_STAGES.length - 1 && (
                  <span className="h-px w-4 shrink-0 bg-gold/30" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
