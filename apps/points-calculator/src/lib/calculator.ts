export interface CalculationInput {
  amount: number;
  multiplier: number;
}

export interface CalculationResult {
  points: number;
  timestamp: string;
}

export function calculatePoints(input: CalculationInput): CalculationResult {
  const points = Math.floor(input.amount * input.multiplier);
  return {
    points,
    timestamp: new Date().toISOString(),
  };
}