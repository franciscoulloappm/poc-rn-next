import { useState } from 'react';
import { calculatePoints } from '../lib/calculator';
import type { CalculationInput, CalculationResult } from '../lib/calculator';

export default function Calculator() {
  const [amount, setAmount] = useState('');
  const [multiplier, setMultiplier] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = () => {
    const input: CalculationInput = {
      amount: parseFloat(amount) || 0,
      multiplier: parseFloat(multiplier) || 1,
    };
    setResult(calculatePoints(input));
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Points Calculator
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Multiplier
          </label>
          <input
            type="number"
            value={multiplier}
            onChange={(e) => setMultiplier(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="1.5"
            step="0.1"
          />
        </div>

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Calculate
        </button>

        {result && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-3xl font-bold text-blue-600">{result.points}</p>
            <p className="text-sm text-gray-600 mt-1">points</p>
            <p className="text-xs text-gray-500 mt-2">
              {new Date(result.timestamp).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}