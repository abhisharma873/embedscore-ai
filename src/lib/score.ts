// KitalKapital™ alternative credit model
// Maps digital business signals -> 0-100 score, risk band, and a suggested loan.
// Weights reflect what actually predicts repayment for micro-sellers:
// revenue scale, transaction frequency (consistency proxy) and reputation.

export interface ScoreInputs {
  monthlySales: number;      // PHP
  rating: number;            // 0 - 5
  transactions: number;      // per month
}

export interface ScoreResult {
  score: number;             // 0 - 100
  band: "Excellent" | "Strong" | "Fair" | "Building";
  bandColor: string;
  loanAmount: number;        // PHP
  apr: number;               // indicative monthly %
  breakdown: { label: string; value: number; max: number }[];
}

// Sub-score helpers (each returns 0..1)
const salesFactor = (s: number) => {
  // log curve: rewards revenue but with diminishing returns; ~PHP 200k saturates
  if (s <= 0) return 0;
  return Math.min(1, Math.log10(s + 1) / Math.log10(200_000));
};

const ratingFactor = (r: number) => {
  // below 3.5 is penalised heavily, 4.8+ is near-perfect
  const clamped = Math.max(0, Math.min(5, r));
  return Math.max(0, (clamped - 3) / 1.8);
};

const frequencyFactor = (t: number) => {
  // consistency proxy; ~300 txns/mo saturates
  if (t <= 0) return 0;
  return Math.min(1, Math.log10(t + 1) / Math.log10(300));
};

export function computeScore(inputs: ScoreInputs): ScoreResult {
  const { monthlySales, rating, transactions } = inputs;

  const sales = salesFactor(monthlySales);
  const rep = ratingFactor(rating);
  const freq = frequencyFactor(transactions);

  // Weighted blend
  const W_SALES = 45;
  const W_FREQ = 30;
  const W_REP = 25;

  const salesPts = sales * W_SALES;
  const freqPts = freq * W_FREQ;
  const repPts = rep * W_REP;

  const score = Math.round(salesPts + freqPts + repPts);

  let band: ScoreResult["band"];
  let bandColor: string;
  if (score >= 80) {
    band = "Excellent";
    bandColor = "#34d399";
  } else if (score >= 65) {
    band = "Strong";
    bandColor = "#4d8cff";
  } else if (score >= 45) {
    band = "Fair";
    bandColor = "#ffb800";
  } else {
    band = "Building";
    bandColor = "#fb7185";
  }

  // Suggested loan: a multiple of monthly sales scaled by score quality.
  // Higher score unlocks a higher revenue multiple (0.3x -> 1.6x of monthly GMV).
  const multiple = 0.3 + (score / 100) * 1.3;
  const rawLoan = monthlySales * multiple;
  // round to nearest 1,000 and cap
  const loanAmount = Math.min(500_000, Math.round(rawLoan / 1000) * 1000);

  // Indicative monthly rate falls as score rises
  const apr = +(4.5 - (score / 100) * 2.8).toFixed(2);

  return {
    score,
    band,
    bandColor,
    loanAmount,
    apr,
    breakdown: [
      { label: "Revenue Scale", value: Math.round(salesPts), max: W_SALES },
      { label: "Transaction Consistency", value: Math.round(freqPts), max: W_FREQ },
      { label: "Customer Reputation", value: Math.round(repPts), max: W_REP },
    ],
  };
}

export const peso = (n: number) =>
  "₱" + n.toLocaleString("en-PH", { maximumFractionDigits: 0 });
