/**
 * Zero-key BeatAPI cost estimator for HappyWan (live baseline: happywan).
 */
export const PRICING = [
  {
    "tier": "480p",
    "rate": 0.0353,
    "note": "$0.2824 per 8s clip (20% off Alibaba list)"
  },
  {
    "tier": "720p",
    "rate": 0.0706,
    "note": "$0.5648 per 8s clip (20% off Alibaba list)"
  },
  {
    "tier": "1080p",
    "rate": 0.1412,
    "note": "$1.1296 per 8s clip (20% off Alibaba list)"
  }
];

export function estimateCost(tierIndex = 0, units = 8) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "second",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 8);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
