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
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '24px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', color: '#1f2937' }}>
        Points Calculator
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
            Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px' }}
            placeholder="100"
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
            Multiplier
          </label>
          <input
            type="number"
            value={multiplier}
            onChange={(e) => setMultiplier(e.target.value)}
            style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px' }}
            placeholder="1.5"
            step="0.1"
          />
        </div>

        <button
          onClick={handleCalculate}
          style={{ width: '100%', backgroundColor: '#2563eb', color: 'white', padding: '12px', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', border: 'none' }}
        >
          Calculate
        </button>

        {result && (
          <div style={{ marginTop: '24px', padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
            <p style={{ fontSize: '48px', fontWeight: 'bold', color: '#2563eb', margin: '0' }}>{result.points}</p>
            <p style={{ fontSize: '14px', color: '#4b5563', marginTop: '4px', margin: '4px 0 0 0' }}>points</p>
            <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px', margin: '8px 0 0 0' }}>
              {new Date(result.timestamp).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
