import React, { useState, useEffect } from 'react';
import { Calculator, TrendingUp, PieChart, CreditCard, FileText, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const AdvancedEMICalculator = () => {
  const [formData, setFormData] = useState({
    vehiclePrice: '',
    downPayment: '',
    loanTenure: 36, // months
    interestRate: 8.5,
    processingFee: 2500,
    insurance: 0,
    extendedWarranty: 0,
    accessories: 0,
    registration: 5000,
    roadTax: 0
  });

  const [emiDetails, setEmiDetails] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [comparisonData, setComparisonData] = useState([]);

  // Calculate EMI
  const calculateEMI = () => {
    const principal = parseFloat(formData.vehiclePrice) - parseFloat(formData.downPayment);
    const rate = parseFloat(formData.interestRate) / 12 / 100;
    const tenure = parseFloat(formData.loanTenure);

    if (principal <= 0) {
      toast.error('Vehicle price should be greater than down payment');
      return;
    }

    const emi = principal * rate * Math.pow(1 + rate, tenure) / (Math.pow(1 + rate, tenure) - 1);
    const totalPayment = emi * tenure;
    const totalInterest = totalPayment - principal;
    const totalCost = parseFloat(formData.vehiclePrice) + parseFloat(formData.processingFee) + 
                     parseFloat(formData.insurance) + parseFloat(formData.extendedWarranty) + 
                     parseFloat(formData.accessories) + parseFloat(formData.registration) + 
                     parseFloat(formData.roadTax);

    const breakdown = {
      vehiclePrice: parseFloat(formData.vehiclePrice),
      downPayment: parseFloat(formData.downPayment),
      loanAmount: principal,
      emi: emi,
      totalPayment: totalPayment,
      totalInterest: totalInterest,
      processingFee: parseFloat(formData.processingFee),
      insurance: parseFloat(formData.insurance),
      extendedWarranty: parseFloat(formData.extendedWarranty),
      accessories: parseFloat(formData.accessories),
      registration: parseFloat(formData.registration),
      roadTax: parseFloat(formData.roadTax),
      totalCost: totalCost
    };

    setEmiDetails(breakdown);
    setShowBreakdown(true);
  };

  // Calculate comparison for different tenures
  const calculateComparison = () => {
    const tenures = [12, 24, 36, 48, 60, 72];
    const principal = parseFloat(formData.vehiclePrice) - parseFloat(formData.downPayment);
    const rate = parseFloat(formData.interestRate) / 12 / 100;

    if (principal <= 0) return;

    const comparison = tenures.map(tenure => {
      const emi = principal * rate * Math.pow(1 + rate, tenure) / (Math.pow(1 + rate, tenure) - 1);
      const totalPayment = emi * tenure;
      const totalInterest = totalPayment - principal;
      return {
        tenure,
        emi,
        totalPayment,
        totalInterest
      };
    });

    setComparisonData(comparison);
  };

  useEffect(() => {
    if (formData.vehiclePrice && formData.downPayment) {
      calculateEMI();
      calculateComparison();
    }
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const downloadEMIReport = () => {
    if (!emiDetails) return;
    
    const report = `
EMI CALCULATION REPORT
=====================

Vehicle Details:
- Vehicle Price: ₹${emiDetails.vehiclePrice.toLocaleString()}
- Down Payment: ₹${emiDetails.downPayment.toLocaleString()}
- Loan Amount: ₹${emiDetails.loanAmount.toLocaleString()}

Loan Details:
- Interest Rate: ${formData.interestRate}% p.a.
- Loan Tenure: ${formData.loanTenure} months
- EMI Amount: ₹${emiDetails.emi.toLocaleString()}

Cost Breakdown:
- Total EMI Payment: ₹${emiDetails.totalPayment.toLocaleString()}
- Total Interest: ₹${emiDetails.totalInterest.toLocaleString()}
- Processing Fee: ₹${emiDetails.processingFee.toLocaleString()}
- Insurance: ₹${emiDetails.insurance.toLocaleString()}
- Registration: ₹${emiDetails.registration.toLocaleString()}
- Road Tax: ₹${emiDetails.roadTax.toLocaleString()}

Total Cost of Ownership: ₹${emiDetails.totalCost.toLocaleString()}
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'emi-calculation-report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast.success('EMI report downloaded successfully!');
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center">
          <Calculator className="h-10 w-10 mr-3 text-blue-600" />
          Advanced EMI Calculator
        </h1>
        <p className="text-xl text-gray-600">
          Calculate your monthly EMI with comprehensive cost breakdown
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Loan Details</h2>
          
          <div className="space-y-6">
            {/* Vehicle Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle Price (₹)
              </label>
              <input
                type="number"
                name="vehiclePrice"
                value={formData.vehiclePrice}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter vehicle price"
              />
            </div>

            {/* Down Payment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Down Payment (₹)
              </label>
              <input
                type="number"
                name="downPayment"
                value={formData.downPayment}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter down payment"
              />
            </div>

            {/* Loan Tenure */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Tenure (Months)
              </label>
              <select
                name="loanTenure"
                value={formData.loanTenure}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={12}>12 Months (1 Year)</option>
                <option value={24}>24 Months (2 Years)</option>
                <option value={36}>36 Months (3 Years)</option>
                <option value={48}>48 Months (4 Years)</option>
                <option value={60}>60 Months (5 Years)</option>
                <option value={72}>72 Months (6 Years)</option>
                <option value={84}>84 Months (7 Years)</option>
              </select>
            </div>

            {/* Interest Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Interest Rate (% p.a.)
              </label>
              <input
                type="number"
                name="interestRate"
                value={formData.interestRate}
                onChange={handleInputChange}
                step="0.1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter interest rate"
              />
            </div>
          </div>

          {/* Additional Costs */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Costs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Processing Fee (₹)
                </label>
                <input
                  type="number"
                  name="processingFee"
                  value={formData.processingFee}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Insurance (₹)
                </label>
                <input
                  type="number"
                  name="insurance"
                  value={formData.insurance}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Extended Warranty (₹)
                </label>
                <input
                  type="number"
                  name="extendedWarranty"
                  value={formData.extendedWarranty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Accessories (₹)
                </label>
                <input
                  type="number"
                  name="accessories"
                  value={formData.accessories}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Registration (₹)
                </label>
                <input
                  type="number"
                  name="registration"
                  value={formData.registration}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Road Tax (₹)
                </label>
                <input
                  type="number"
                  name="roadTax"
                  value={formData.roadTax}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {/* EMI Result */}
          {emiDetails && (
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Your Monthly EMI</h3>
                <div className="text-4xl font-bold">
                  ₹{emiDetails.emi.toLocaleString()}
                </div>
                <p className="text-blue-100 mt-2">
                  For {formData.loanTenure} months at {formData.interestRate}% p.a.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white bg-opacity-20 rounded-lg p-3">
                  <div className="text-sm opacity-90">Loan Amount</div>
                  <div className="text-lg font-semibold">₹{emiDetails.loanAmount.toLocaleString()}</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-3">
                  <div className="text-sm opacity-90">Total Interest</div>
                  <div className="text-lg font-semibold">₹{emiDetails.totalInterest.toLocaleString()}</div>
                </div>
              </div>

              <button
                onClick={downloadEMIReport}
                className="w-full mt-4 bg-white text-blue-600 py-3 px-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                <Download className="h-5 w-5 mr-2" />
                Download EMI Report
              </button>
            </div>
          )}

          {/* Cost Breakdown */}
          {showBreakdown && emiDetails && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-green-600" />
                Cost Breakdown
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Vehicle Price</span>
                  <span className="font-semibold">₹{emiDetails.vehiclePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Down Payment</span>
                  <span className="font-semibold text-green-600">-₹{emiDetails.downPayment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Loan Amount</span>
                  <span className="font-semibold">₹{emiDetails.loanAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Total EMI Payment</span>
                  <span className="font-semibold">₹{emiDetails.totalPayment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Processing Fee</span>
                  <span className="font-semibold">₹{emiDetails.processingFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Insurance</span>
                  <span className="font-semibold">₹{emiDetails.insurance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-red-200 bg-red-50">
                  <span className="text-red-700 font-semibold">Total Cost of Ownership</span>
                  <span className="font-bold text-red-700">₹{emiDetails.totalCost.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tenure Comparison */}
          {comparisonData.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                Tenure Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2">Tenure</th>
                      <th className="text-right py-2">EMI</th>
                      <th className="text-right py-2">Total Payment</th>
                      <th className="text-right py-2">Interest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((item, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-2">{item.tenure} months</td>
                        <td className="text-right py-2 font-semibold">₹{item.emi.toLocaleString()}</td>
                        <td className="text-right py-2">₹{item.totalPayment.toLocaleString()}</td>
                        <td className="text-right py-2 text-red-600">₹{item.totalInterest.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Loan Tips */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Loan Tips</h3>
            <ul className="text-blue-800 space-y-2 text-sm">
              <li>• Higher down payment reduces EMI and total interest</li>
              <li>• Shorter tenure means lower total interest but higher EMI</li>
              <li>• Compare interest rates from multiple banks</li>
              <li>• Consider processing fees and hidden charges</li>
              <li>• Insurance is mandatory for vehicle loans</li>
              <li>• Pre-closure options can save interest</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedEMICalculator;
