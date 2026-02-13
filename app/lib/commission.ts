export interface CommissionLevel {
  level: number;
  percentage: number;
}

export const DEFAULT_LEVELS: CommissionLevel[] = [
  { level: 1, percentage: 30 },
  { level: 2, percentage: 10 },
  { level: 3, percentage: 5 }
];

export function distributeCommission(amount: number, levels = DEFAULT_LEVELS) {
  return levels.map((item) => ({ ...item, earning: Math.round((amount * item.percentage) / 100) }));
}
