import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

interface CalculationResult {
  points: number;
  timestamp: string;
}

function calculatePoints(amount: number, multiplier: number): CalculationResult {
  return {
    points: Math.floor(amount * multiplier),
    timestamp: new Date().toISOString(),
  };
}

export default function Calculator() {
  const [amount, setAmount] = useState('');
  const [multiplier, setMultiplier] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = () => {
    setResult(calculatePoints(parseFloat(amount) || 0, parseFloat(multiplier) || 1));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Points Calculator</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="100"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Multiplier</Text>
        <TextInput
          style={styles.input}
          value={multiplier}
          onChangeText={setMultiplier}
          keyboardType="numeric"
          placeholder="1.5"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleCalculate} activeOpacity={0.85}>
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>

      {result && (
        <View style={styles.result}>
          <Text style={styles.resultPoints}>{result.points}</Text>
          <Text style={styles.resultLabel}>points</Text>
          <Text style={styles.resultDate}>{new Date(result.timestamp).toLocaleString()}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 24,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  result: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  resultPoints: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  resultLabel: {
    fontSize: 14,
    color: '#4b5563',
    marginTop: 4,
  },
  resultDate: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 8,
  },
});
