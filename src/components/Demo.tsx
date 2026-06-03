import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { computeScore, peso, type ScoreInputs } from "../lib/score";
import { Sparkles, TrendingUp, ShieldCheck } from "lucide-react";

function Gauge({ score, color }: { score: number; color: string }) {
  const r = 84;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  return (
    <div className="relative h-56 w-56">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(77,140,255,0.12)" strokeWidth="14" />
        <motion.circle
          cx="100" cy="100" r={r} fill="none" stroke={color} strokeWidth="14"
          strokeLinecap="round" strokeDasharray={c}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: "spring", stiffness: 60, damping: 16 }}
          style={{ filter: `drop-shadow(0 0 10px ${color}99)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={score}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-6xl font-bold"
          style={{ color }}
        >
          {score}
        </motion.span>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-mist/50">KitalKapital</span>
      </div>
    </div>
  );
}

const fields: { key: keyof ScoreInputs; label: string; min: number; max: number; step: number; suffix?: string; fmt?: (n: number) => string }[] = [
  { key: "monthlySales", label: "Monthly Sales (GMV)", min: 0, max: 300000, step: 5000, fmt: peso },
  { key: "rating", label: "Average Customer Rating", min: 0, max: 5, step: 0.1, suffix: " ★" },
  { key: "transactions", label: "Transactions / Month", min: 0, max: 400, step: 5 },
];

export default function Demo() {
  const [inputs, setInputs] = useState<ScoreInputs>({
    monthlySales: 85000,
    rating: 4.6,
    transactions: 140,
  });

  const result = useMemo(() => computeScore(inputs), [inputs]);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
      {/* Inputs */}
      <div className="glass rounded-3xl p-7 sm:p-9">
        <div className="mb-7 flex items-center gap-2 text-electric-400">
          <Sparkles size={18} />
          <span className="font-mono text-xs uppercase tracking-[0.25em]">Live Underwriting</span>
        </div>
        <div className="space-y-8">
          {fields.map((f) => {
            const val = inputs[f.key];
            return (
              <div key={f.key}>
                <div className="mb-2 flex items-baseline justify-between">
                  <label className="text-sm text-mist/70">{f.label}</label>
                  <span className="font-mono text-sm font-medium text-mist">
                    {f.fmt ? f.fmt(val) : val}{f.suffix ?? ""}
                  </span>
                </div>
                <input
                  type="range"
                  min={f.min} max={f.max} step={f.step} value={val}
                  onChange={(e) => setInputs((p) => ({ ...p, [f.key]: +e.target.value }))}
                  className="w-full cursor-pointer accent-electric-500"
                  aria-label={f.label}
                />
              </div>
            );
          })}
        </div>
        <p className="mt-7 font-mono text-[11px] leading-relaxed text-mist/40">
          Illustrative model. Real KitalKapital underwriting ingests live platform
          APIs (Shopee, TikTok Shop, GCash) and refund / dispute history.
        </p>
      </div>

      {/* Result */}
      <div className="flex flex-col items-center gap-7 rounded-3xl border border-electric-500/10 bg-navy-900/40 p-7 text-center sm:p-9">
        <Gauge score={result.score} color={result.bandColor} />

        <AnimatePresence mode="wait">
          <motion.div
            key={result.band}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="rounded-full px-4 py-1.5 text-sm font-medium"
            style={{ background: `${result.bandColor}22`, color: result.bandColor }}
          >
            {result.band} · Risk band
          </motion.div>
        </AnimatePresence>

        <div className="grid w-full grid-cols-2 gap-3">
          <div className="rounded-2xl bg-navy-800/60 p-4 text-left">
            <div className="mb-1 flex items-center gap-1.5 text-mist/50">
              <TrendingUp size={14} /><span className="text-xs">Suggested loan</span>
            </div>
            <div className="font-display text-2xl font-semibold text-signal-400">{peso(result.loanAmount)}</div>
          </div>
          <div className="rounded-2xl bg-navy-800/60 p-4 text-left">
            <div className="mb-1 flex items-center gap-1.5 text-mist/50">
              <ShieldCheck size={14} /><span className="text-xs">Indicative rate</span>
            </div>
            <div className="font-display text-2xl font-semibold text-mist">{result.apr}%<span className="text-sm text-mist/40">/mo</span></div>
          </div>
        </div>

        <div className="w-full space-y-3">
          {result.breakdown.map((b) => (
            <div key={b.label}>
              <div className="mb-1 flex justify-between text-xs text-mist/60">
                <span>{b.label}</span><span className="font-mono">{b.value}/{b.max}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-700">
                <motion.div
                  className="h-full rounded-full bg-electric-500"
                  animate={{ width: `${(b.value / b.max) * 100}%` }}
                  transition={{ type: "spring", stiffness: 80, damping: 18 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
