import React, { useState } from 'react';
import { 
  CreditCard, 
  Shield, 
  Calculator, 
  TrendingUp, 
  Banknote,
  FileText,
  Download,
  CheckCircle,
  AlertCircle,
  Info,
  Star,
  Building2,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import toast from 'react-hot-toast';

const FinancingTools = () => {
  const [activeTab, setActiveTab] = useState('loans');
  const [loanForm, setLoanForm] = useState({
    vehiclePrice: '',
    downPayment: '',
    tenure: 36,
    interestRate: 8.5,
    annualIncome: '',
    employmentType: 'salaried',
    creditScore: 'good'
  });

  const [insuranceForm, setInsuranceForm] = useState({
    vehicleType: 'two-wheeler',
    vehicleValue: '',
    age: '',
    drivingExperience: '',
    previousClaims: 'no',
    coverageType: 'comprehensive'
  });

  const banks = [
    {
      name: 'HDFC Bank',
      interestRate: 8.5,
      processingFee: 2500,
      maxTenure: 60,
      rating: 4.5,
      features: ['Quick Approval', 'Online Application', 'Flexible EMI'],
      contact: '1800-123-4567'
    },
    {
      name: 'ICICI Bank',
      interestRate: 8.75,
      processingFee: 3000,
      maxTenure: 60,
      rating: 4.3,
      features: ['Low Interest Rate', 'No Prepayment Charges', 'Insurance Included'],
      contact: '1800-210-0109'
    },
    {
      name: 'State Bank of India',
      interestRate: 9.0,
      processingFee: 2000,
      maxTenure: 72,
      rating: 4.2,
      features: ['Government Bank', 'Low Processing Fee', 'Easy Documentation'],
      contact: '1800-425-3800'
    },
    {
      name: 'Bajaj Finance',
      interestRate: 9.5,
      processingFee: 1500,
      maxTenure: 48,
      rating: 4.0,
      features: ['Fast Processing', 'Flexible Tenure', 'Zero Down Payment Option'],
      contact: '1800-102-8181'
    }
  ];

  const insuranceCompanies = [
    {
      name: 'Bajaj Allianz',
      premium: 8500,
      rating: 4.5,
      features: ['Cashless Claims', '24x7 Support', 'Quick Settlement'],
      contact: '1800-209-5858'
    },
    {
      name: 'HDFC ERGO',
      premium: 9200,
      rating: 4.4,
      features: ['Digital Claims', 'Zero Depreciation', 'Engine Protection'],
      contact: '1800-266-7788'
    },
    {
      name: 'ICICI Lombard',
      premium: 8800,
      rating: 4.3,
      features: ['Instant Policy', 'Roadside Assistance', 'Personal Accident Cover'],
      contact: '1800-2666'
    },
    {
      name: 'Reliance General',
      premium: 7800,
      rating: 4.2,
      features: ['Low Premium', 'Easy Renewal', 'Comprehensive Coverage'],
      contact: '1800-3009'
    }
  ];

  const calculateLoan = () => {
    const principal = parseFloat(loanForm.vehiclePrice) - parseFloat(loanForm.downPayment);
    const rate = parseFloat(loanForm.interestRate) / 12 / 100;
    const tenure = parseFloat(loanForm.tenure);

    if (principal <= 0) {
      toast.error('Vehicle price should be greater than down payment');
      return null;
    }

    const emi = principal * rate * Math.pow(1 + rate, tenure) / (Math.pow(1 + rate, tenure) - 1);
    const totalPayment = emi * tenure;
    const totalInterest = totalPayment - principal;

    return {
      principal,
      emi,
      totalPayment,
      totalInterest,
      processingFee: banks[0].processingFee
    };
  };

  const calculateInsurance = () => {
    const basePremium = parseFloat(insuranceForm.vehicleValue) * 0.02;
    let finalPremium = basePremium;

    // Age factor
    if (parseInt(insuranceForm.age) < 25) finalPremium *= 1.2;
    else if (parseInt(insuranceForm.age) > 50) finalPremium *= 1.1;

    // Experience factor
    if (parseInt(insuranceForm.drivingExperience) < 3) finalPremium *= 1.15;

    // Claims history
    if (insuranceForm.previousClaims === 'yes') finalPremium *= 1.25;

    return {
      basePremium,
      finalPremium: Math.round(finalPremium),
      coverage: insuranceForm.coverageType
    };
  };

  const handleLoanSubmit = (e) => {
    e.preventDefault();
    const result = calculateLoan();
    if (result) {
      toast.success('Loan calculation completed!');
    }
  };

  const handleInsuranceSubmit = (e) => {
    e.preventDefault();
    const result = calculateInsurance();
    toast.success('Insurance quote generated!');
  };

  const downloadQuote = (type, data) => {
    const quote = type === 'loan' ? `
LOAN QUOTE
==========
Vehicle Price: ₹${data.vehiclePrice}
Down Payment: ₹${data.downPayment}
Loan Amount: ₹${data.principal.toLocaleString()}
Interest Rate: ${data.interestRate}% p.a.
Tenure: ${data.tenure} months
EMI: ₹${data.emi.toLocaleString()}
Total Interest: ₹${data.totalInterest.toLocaleString()}
Processing Fee: ₹${data.processingFee}
    ` : `
INSURANCE QUOTE
===============
Vehicle Type: ${data.vehicleType}
Coverage Type: ${data.coverageType}
Premium: ₹${data.finalPremium.toLocaleString()}
Age: ${data.age} years
Driving Experience: ${data.drivingExperience} years
    `;

    const blob = new Blob([quote], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}-quote-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} quote downloaded!`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center">
          <Banknote className="h-10 w-10 mr-3 text-green-600" />
          Financing & Insurance Tools
        </h1>
        <p className="text-xl text-gray-600">
          Get the best financing options and insurance quotes for your vehicle
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-lg mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'loans', label: 'Vehicle Loans', icon: CreditCard },
              { id: 'insurance', label: 'Insurance', icon: Shield },
              { id: 'calculators', label: 'Calculators', icon: Calculator },
              { id: 'comparison', label: 'Compare Offers', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Vehicle Loans Tab */}
      {activeTab === 'loans' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Loan Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Apply for Vehicle Loan</h2>
            <form onSubmit={handleLoanSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Price (₹)
                </label>
                <input
                  type="number"
                  value={loanForm.vehiclePrice}
                  onChange={(e) => setLoanForm({...loanForm, vehiclePrice: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Down Payment (₹)
                </label>
                <input
                  type="number"
                  value={loanForm.downPayment}
                  onChange={(e) => setLoanForm({...loanForm, downPayment: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Tenure (Months)
                </label>
                <select
                  value={loanForm.tenure}
                  onChange={(e) => setLoanForm({...loanForm, tenure: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value={12}>12 Months</option>
                  <option value={24}>24 Months</option>
                  <option value={36}>36 Months</option>
                  <option value={48}>48 Months</option>
                  <option value={60}>60 Months</option>
                  <option value={72}>72 Months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Income (₹)
                </label>
                <input
                  type="number"
                  value={loanForm.annualIncome}
                  onChange={(e) => setLoanForm({...loanForm, annualIncome: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Employment Type
                </label>
                <select
                  value={loanForm.employmentType}
                  onChange={(e) => setLoanForm({...loanForm, employmentType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="salaried">Salaried</option>
                  <option value="self-employed">Self Employed</option>
                  <option value="business">Business Owner</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 font-semibold"
              >
                Calculate Loan Options
              </button>
            </form>
          </div>

          {/* Bank Offers */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Available Loan Offers</h2>
            {banks.map((bank, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-8 w-8 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-lg">{bank.name}</h3>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{bank.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{bank.interestRate}%</div>
                    <div className="text-sm text-gray-600">Interest Rate</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">Processing Fee</div>
                    <div className="font-semibold">₹{bank.processingFee.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Max Tenure</div>
                    <div className="font-semibold">{bank.maxTenure} months</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Features:</div>
                  <div className="flex flex-wrap gap-2">
                    {bank.features.map((feature, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </button>
                  <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span>Apply Online</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insurance Tab */}
      {activeTab === 'insurance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Insurance Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Get Insurance Quote</h2>
            <form onSubmit={handleInsuranceSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Value (₹)
                </label>
                <input
                  type="number"
                  value={insuranceForm.vehicleValue}
                  onChange={(e) => setInsuranceForm({...insuranceForm, vehicleValue: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Age
                </label>
                <input
                  type="number"
                  value={insuranceForm.age}
                  onChange={(e) => setInsuranceForm({...insuranceForm, age: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Driving Experience (Years)
                </label>
                <select
                  value={insuranceForm.drivingExperience}
                  onChange={(e) => setInsuranceForm({...insuranceForm, drivingExperience: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="0-1">0-1 years</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5+">5+ years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Previous Claims
                </label>
                <select
                  value={insuranceForm.previousClaims}
                  onChange={(e) => setInsuranceForm({...insuranceForm, previousClaims: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="no">No Claims</option>
                  <option value="yes">Had Claims</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Coverage Type
                </label>
                <select
                  value={insuranceForm.coverageType}
                  onChange={(e) => setInsuranceForm({...insuranceForm, coverageType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="comprehensive">Comprehensive</option>
                  <option value="third-party">Third Party Only</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 font-semibold"
              >
                Get Insurance Quotes
              </button>
            </form>
          </div>

          {/* Insurance Companies */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Insurance Providers</h2>
            {insuranceCompanies.map((company, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="font-semibold text-lg">{company.name}</h3>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{company.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">₹{company.premium.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Annual Premium</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Features:</div>
                  <div className="flex flex-wrap gap-2">
                    {company.features.map((feature, idx) => (
                      <span key={idx} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>Call {company.contact}</span>
                  </button>
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span>Buy Online</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Calculators Tab */}
      {activeTab === 'calculators' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* EMI Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Calculator className="h-6 w-6 text-blue-600" />
              <h3 className="text-lg font-semibold">EMI Calculator</h3>
            </div>
            <p className="text-gray-600 mb-4">Calculate your monthly EMI payments</p>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
              Open Calculator
            </button>
          </div>

          {/* Down Payment Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Banknote className="h-6 w-6 text-green-600" />
              <h3 className="text-lg font-semibold">Down Payment Calculator</h3>
            </div>
            <p className="text-gray-600 mb-4">Calculate optimal down payment amount</p>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700">
              Open Calculator
            </button>
          </div>

          {/* Insurance Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-6 w-6 text-purple-600" />
              <h3 className="text-lg font-semibold">Insurance Calculator</h3>
            </div>
            <p className="text-gray-600 mb-4">Estimate your insurance premium</p>
            <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700">
              Open Calculator
            </button>
          </div>

          {/* Fuel Cost Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-semibold">Fuel Cost Calculator</h3>
            </div>
            <p className="text-gray-600 mb-4">Calculate your monthly fuel expenses</p>
            <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700">
              Open Calculator
            </button>
          </div>

          {/* Total Cost Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="h-6 w-6 text-red-600" />
              <h3 className="text-lg font-semibold">Total Cost Calculator</h3>
            </div>
            <p className="text-gray-600 mb-4">Calculate total cost of ownership</p>
            <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700">
              Open Calculator
            </button>
          </div>

          {/* Loan Eligibility Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="h-6 w-6 text-indigo-600" />
              <h3 className="text-lg font-semibold">Loan Eligibility</h3>
            </div>
            <p className="text-gray-600 mb-4">Check your loan eligibility amount</p>
            <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700">
              Check Eligibility
            </button>
          </div>
        </div>
      )}

      {/* Comparison Tab */}
      {activeTab === 'comparison' && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Compare Offers</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4">Bank/Provider</th>
                  <th className="text-left py-3 px-4">Interest Rate</th>
                  <th className="text-left py-3 px-4">Processing Fee</th>
                  <th className="text-left py-3 px-4">Max Tenure</th>
                  <th className="text-left py-3 px-4">Features</th>
                  <th className="text-left py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {banks.map((bank, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">{bank.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-lg font-semibold text-green-600">{bank.interestRate}%</span>
                    </td>
                    <td className="py-3 px-4">₹{bank.processingFee.toLocaleString()}</td>
                    <td className="py-3 px-4">{bank.maxTenure} months</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {bank.features.slice(0, 2).map((feature, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                        Apply Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">Need Help?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3">
            <Phone className="h-5 w-5 text-blue-600" />
            <div>
              <div className="font-medium">Call Us</div>
              <div className="text-sm text-blue-700">1800-123-4567</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="h-5 w-5 text-blue-600" />
            <div>
              <div className="font-medium">Email Support</div>
              <div className="text-sm text-blue-700">support@vahanbazar.com</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-blue-600" />
            <div>
              <div className="font-medium">Visit Us</div>
              <div className="text-sm text-blue-700">Find nearest branch</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancingTools;
