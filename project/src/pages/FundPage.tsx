import React, { useState } from 'react';
import { DollarSign, TrendingUp, Users, FileText, AlertCircle, CheckCircle, CreditCard, Calendar, IndianRupee } from 'lucide-react';

const FundPage = () => {
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [contributionAmount, setContributionAmount] = useState(500);

  const fundStats = {
    totalFund: 125000,
    monthlyCollection: 75000,
    totalMembers: 150,
    contributingMembers: 142,
    utilizationRate: 85
  };

  const recentTransactions = [
    {
      id: 1,
      type: 'collection',
      description: 'Monthly contributions - December 2024',
      amount: 71000,
      date: '2024-12-01',
      status: 'completed'
    },
    {
      id: 2,
      type: 'disbursement',
      description: 'Emergency medical assistance - Mumbai',
      amount: -15000,
      date: '2024-11-28',
      status: 'completed',
      beneficiary: 'Member Family'
    },
    {
      id: 3,
      type: 'disbursement',
      description: 'Blood donation camp - Delhi',
      amount: -8000,
      date: '2024-11-25',
      status: 'completed',
      beneficiary: 'Community Service'
    },
    {
      id: 4,
      type: 'collection',
      description: 'Monthly contributions - November 2024',
      amount: 69500,
      date: '2024-11-01',
      status: 'completed'
    }
  ];

  const fundPolicies = [
    {
      title: 'Monthly Contribution',
      description: 'Every member contributes ₹500 per month to maintain the fund.',
      icon: IndianRupee,
      color: 'blue'
    },
    {
      title: 'Emergency Assistance',
      description: 'Up to ₹25,000 available for verified emergency situations.',
      icon: AlertCircle,
      color: 'red'
    },
    {
      title: 'Community Projects',
      description: 'Fund allocation for social drives and charitable activities.',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Transparency',
      description: 'Monthly reports shared with all contributing members.',
      icon: FileText,
      color: 'purple'
    }
  ];

  const upcomingBudget = [
    { category: 'Emergency Reserve', allocated: 50000, percentage: 40 },
    { category: 'Medical Camps', allocated: 25000, percentage: 20 },
    { category: 'Blood Donation Drives', allocated: 15000, percentage: 12 },
    { category: 'Educational Support', allocated: 12500, percentage: 10 },
    { category: 'Administrative Costs', allocated: 10000, percentage: 8 },
    { category: 'Miscellaneous', allocated: 12500, percentage: 10 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-900 to-green-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white bg-opacity-10 p-4 rounded-full">
                <DollarSign className="h-12 w-12 text-green-300" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">Brotherhood Clan Fund</h1>
            <p className="text-xl text-green-100">Transparent community fund for emergencies and social impact</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Fund Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-gray-900">Total Fund</h3>
                <p className="text-2xl font-bold text-green-600">₹{fundStats.totalFund.toLocaleString()}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Available for community use</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-gray-900">Monthly Collection</h3>
                <p className="text-2xl font-bold text-blue-600">₹{fundStats.monthlyCollection.toLocaleString()}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Current month contributions</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-gray-900">Contributing Members</h3>
                <p className="text-2xl font-bold text-purple-600">{fundStats.contributingMembers}/{fundStats.totalMembers}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              {((fundStats.contributingMembers / fundStats.totalMembers) * 100).toFixed(1)}% participation rate
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-3 rounded-full">
                <FileText className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-gray-900">Utilization Rate</h3>
                <p className="text-2xl font-bold text-orange-600">{fundStats.utilizationRate}%</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">Fund utilization efficiency</p>
          </div>
        </div>

        {/* Fund Policies */}
        <div className="bg-white rounded-lg p-6 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Fund Policy Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fundPolicies.map((policy, index) => {
              const Icon = policy.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`bg-${policy.color}-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                    <Icon className={`h-8 w-8 text-${policy.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{policy.title}</h3>
                  <p className="text-sm text-gray-600">{policy.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contribution Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 border border-green-200">
            <div className="flex items-center mb-4">
              <CreditCard className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">Monthly Contribution</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Contribute ₹500 monthly to maintain your active membership and support the brotherhood fund.
            </p>
            <div className="bg-white rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Standard Contribution:</span>
                <span className="text-lg font-bold text-green-600">₹500/month</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Next Due:</span>
                <span className="text-sm font-medium text-gray-900">January 1, 2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Auto-debit:</span>
                <span className="text-sm font-medium text-blue-600">Enabled</span>
              </div>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowContributeModal(true)}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md transition-colors"
              >
                Contribute Now
              </button>
              <button className="px-4 py-2 border border-green-600 text-green-600 hover:bg-green-50 font-semibold rounded-md transition-colors">
                Set Auto-pay
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Budget Allocation</h3>
            <div className="space-y-4">
              {upcomingBudget.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">{item.category}</span>
                      <span className="text-sm text-gray-600">₹{item.allocated.toLocaleString()}</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-lg p-6 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Fund Activity</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Description</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        {transaction.date}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">{transaction.description}</p>
                        {transaction.beneficiary && (
                          <p className="text-sm text-gray-600">{transaction.beneficiary}</p>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-semibold ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exit Policy */}
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <AlertCircle className="h-6 w-6 text-orange-600 mr-3" />
            <h3 className="text-xl font-semibold text-gray-900">Exit Policy</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Voluntary Exit</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 30-day notice period required</li>
                <li>• No refund of previous contributions</li>
                <li>• Access to emergency support continues for 90 days</li>
                <li>• Re-joining allowed after 6 months</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Involuntary Exit</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Violation of community rules</li>
                <li>• Non-payment for 3 consecutive months</li>
                <li>• Core committee decision with majority vote</li>
                <li>• No refund or continuing benefits</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Contribution Modal */}
      {showContributeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Make Contribution</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contribution Amount</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      value={contributionAmount}
                      onChange={(e) => setContributionAmount(Number(e.target.value))}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      min="500"
                      step="100"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Minimum contribution: ₹500</p>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-md p-4">
                  <h4 className="font-semibold text-green-900 mb-2">Payment Options:</h4>
                  <div className="space-y-2 text-sm text-green-700">
                    <label className="flex items-center">
                      <input type="radio" name="payment" className="mr-2" defaultChecked />
                      UPI / Digital Payment
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="payment" className="mr-2" />
                      Bank Transfer
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="payment" className="mr-2" />
                      Razorpay Gateway
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowContributeModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert(`Contribution of ₹${contributionAmount} initiated! You will be redirected to payment gateway.`);
                    setShowContributeModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors"
                >
                  Proceed to Pay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FundPage;