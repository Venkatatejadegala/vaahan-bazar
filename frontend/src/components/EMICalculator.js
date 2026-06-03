import React, { useState, useEffect, useCallback } from 'react';
import { Calculator } from 'lucide-react';

function EMICalculator() {
  const [amount, setAmount] = useState('80000');
  const [rate, setRate] = useState('12');
  const [months, setMonths] = useState('36');
  const [emi, setEmi] = useState(null);
  const [totalAmount, setTotalAmount] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState('');

  // Auto-calculate when inputs change
  useEffect(() => {
    if (amount && rate && months) {
      calculateEMI();
    }
  }, [calculateEMI]);

  const calculateEMI = useCallback(() => {
    const P = parseFloat(amount);
    const R = parseFloat(rate);
    const N = parseInt(months);
    
    // Clear previous errors
    setError('');
    
    // Validation
    if (!amount || !rate || !months) {
      setEmi(null);
      setTotalAmount(null);
      setTotalInterest(null);
      return;
    }
    
    if (P <= 0) {
      setError('Loan amount must be greater than 0');
      setEmi(null);
      setTotalAmount(null);
      setTotalInterest(null);
      return;
    }
    
    if (R <= 0) {
      setError('Interest rate must be greater than 0');
      setEmi(null);
      setTotalAmount(null);
      setTotalInterest(null);
      return;
    }
    
    if (N <= 0) {
      setError('Loan tenure must be greater than 0');
      setEmi(null);
      setTotalAmount(null);
      setTotalInterest(null);
      return;
    }
    
    // Convert annual rate to monthly rate
    const monthlyRate = R / 12 / 100;
    
    // EMI Formula: P * R * (1 + R)^N / ((1 + R)^N - 1)
    const emiVal = (P * monthlyRate * Math.pow(1 + monthlyRate, N)) / (Math.pow(1 + monthlyRate, N) - 1);
    const total = emiVal * N;
    const interest = total - P;
    
    setEmi(emiVal.toFixed(2));
    setTotalAmount(total.toFixed(2));
    setTotalInterest(interest.toFixed(2));
  }, [amount, rate, months]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-6">
        <Calculator className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold text-gray-900">EMI Calculator</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Amount (₹)
          </label>
          <input
            type="number"
            placeholder="e.g. 100000"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Interest Rate (% per annum)
          </label>
          <input
            type="number"
            step="0.1"
            placeholder="e.g. 12"
            value={rate}
            onChange={e => setRate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Tenure (months)
          </label>
          <input
            type="number"
            placeholder="e.g. 24"
            value={months}
            onChange={e => setMonths(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Quick presets:</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setAmount('50000');
              setRate('12');
              setMonths('24');
            }}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
          >
            ₹50k, 12%, 24m
          </button>
          <button
            onClick={() => {
              setAmount('100000');
              setRate('10');
              setMonths('36');
            }}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
          >
            ₹1L, 10%, 36m
          </button>
          <button
            onClick={() => {
              setAmount('150000');
              setRate('8');
              setMonths('48');
            }}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
          >
            ₹1.5L, 8%, 48m
          </button>
        </div>
      </div>

      <button
        onClick={calculateEMI}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
      >
        Calculate EMI
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {emi && (
        <div className="mt-8 space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-green-800 mb-2">EMI Calculation Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₹{emi}</div>
                <div className="text-sm text-green-700">Monthly EMI</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₹{totalAmount}</div>
                <div className="text-sm text-green-700">Total Amount</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₹{totalInterest}</div>
                <div className="text-sm text-green-700">Total Interest</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EMICalculator;
