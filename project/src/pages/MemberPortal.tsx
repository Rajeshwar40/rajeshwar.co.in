import React, { useState } from 'react';
import { User, CreditCard, AlertTriangle, MessageSquare, Users, TrendingUp, Calendar, Phone, Mail, MapPin, Edit3, Bell, DollarSign } from 'lucide-react';

interface MemberPortalProps {
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'member' | 'admin' | 'core';
    joinDate: string;
    fundContribution: number;
    referredBy?: string;
  };
}

const MemberPortal: React.FC<MemberPortalProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [supportRequest, setSupportRequest] = useState({
    type: 'general',
    description: '',
    urgency: 'medium'
  });

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: User },
    { id: 'contributions', label: 'Fund Tracker', icon: CreditCard },
    { id: 'support', label: 'Support Request', icon: AlertTriangle },
    { id: 'community', label: 'Community', icon: Users }
  ];

  const contributionHistory = [
    { month: 'December 2024', amount: 500, status: 'paid', date: '2024-12-01' },
    { month: 'November 2024', amount: 500, status: 'paid', date: '2024-11-01' },
    { month: 'October 2024', amount: 500, status: 'paid', date: '2024-10-01' },
    { month: 'September 2024', amount: 500, status: 'paid', date: '2024-09-01' },
    { month: 'August 2024', amount: 500, status: 'paid', date: '2024-08-01' },
    { month: 'July 2024', amount: 500, status: 'paid', date: '2024-07-01' }
  ];

  const communityStats = {
    totalMembers: 150,
    activeMembers: 142,
    emergencyRequests: 45,
    jobPostings: 28,
    socialEvents: 12
  };

  const recentActivities = [
    {
      id: 1,
      type: 'contribution',
      description: 'Monthly contribution received - December 2024',
      date: '2024-12-01',
      status: 'completed'
    },
    {
      id: 2,
      type: 'emergency',
      description: 'Emergency assistance provided to member family',
      date: '2024-11-28',
      status: 'completed'
    },
    {
      id: 3,
      type: 'event',
      description: 'Participated in blood donation camp - Mumbai',
      date: '2024-11-25',
      status: 'completed'
    }
  ];

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Support request submitted! You will be contacted within 24 hours.');
    setSupportRequest({ type: 'general', description: '', urgency: 'medium' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800';
      case 'core':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
                <p className="text-gray-600">Member since {user.joinDate}</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.role)}`}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Member
              </span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <DollarSign className="h-8 w-8 text-blue-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-blue-600">Total Contribution</p>
                        <p className="text-2xl font-bold text-blue-900">₹{user.fundContribution.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <Users className="h-8 w-8 text-green-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-600">Active Members</p>
                        <p className="text-2xl font-bold text-green-900">{communityStats.activeMembers}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <AlertTriangle className="h-8 w-8 text-red-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-red-600">Emergency Requests</p>
                        <p className="text-2xl font-bold text-red-900">{communityStats.emergencyRequests}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <TrendingUp className="h-8 w-8 text-purple-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-purple-600">Social Events</p>
                        <p className="text-2xl font-bold text-purple-900">{communityStats.socialEvents}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile Information */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
                      <button className="text-blue-600 hover:text-blue-700">
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">{user.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-700">Joined: {user.joinDate}</span>
                      </div>
                      {user.referredBy && (
                        <div className="flex items-center space-x-3">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-700">Referred by: {user.referredBy}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      {recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start space-x-3">
                          <div className="bg-blue-100 rounded-full p-1">
                            <Calendar className="h-3 w-3 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{activity.description}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Fund Tracker Tab */}
            {activeTab === 'contributions' && (
              <div className="space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Contribution Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">₹{user.fundContribution.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Total Contributed</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">₹500</p>
                      <p className="text-sm text-gray-600">Monthly Amount</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">{Math.floor(user.fundContribution / 500)}</p>
                      <p className="text-sm text-gray-600">Months Paid</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Contribution History</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {contributionHistory.map((contribution, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {contribution.month}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              ₹{contribution.amount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(contribution.status)}`}>
                                {contribution.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {contribution.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Payment</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Due Date: January 5, 2025</p>
                      <p className="text-lg font-semibold text-gray-900">Amount: ₹500</p>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
                      Pay Now
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Support Request Tab */}
            {activeTab === 'support' && (
              <div className="space-y-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
                    <h3 className="text-lg font-semibold text-gray-900">Request Support</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Need help? Submit a support request and our brotherhood will assist you within 24 hours.
                  </p>
                  
                  <form onSubmit={handleSupportSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Support Type</label>
                      <select
                        value={supportRequest.type}
                        onChange={(e) => setSupportRequest({...supportRequest, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <option value="general">General Support</option>
                        <option value="emergency">Emergency Assistance</option>
                        <option value="financial">Financial Help</option>
                        <option value="medical">Medical Emergency</option>
                        <option value="legal">Legal Assistance</option>
                        <option value="job">Career Support</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        value={supportRequest.description}
                        onChange={(e) => setSupportRequest({...supportRequest, description: e.target.value})}
                        placeholder="Please describe your situation in detail..."
                        rows={5}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                      <select
                        value={supportRequest.urgency}
                        onChange={(e) => setSupportRequest({...supportRequest, urgency: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <option value="low">Low (Within 1 week)</option>
                        <option value="medium">Medium (Within 3 days)</option>
                        <option value="high">High (Within 24 hours)</option>
                        <option value="critical">Critical (Immediate)</option>
                      </select>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-colors"
                    >
                      Submit Support Request
                    </button>
                  </form>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contacts</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Phone className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                      <p className="font-medium text-gray-900">24/7 Emergency</p>
                      <p className="text-sm text-gray-600">+91 98765 43210</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Mail className="h-6 w-6 text-green-600 mx-auto mb-2" />
                      <p className="font-medium text-gray-900">Email Support</p>
                      <p className="text-sm text-gray-600">help@brotherhood.com</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <MessageSquare className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                      <p className="font-medium text-gray-900">WhatsApp Group</p>
                      <p className="text-sm text-gray-600">Join Community Chat</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Community Tab */}
            {activeTab === 'community' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Stats</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Members:</span>
                        <span className="font-semibold text-gray-900">{communityStats.totalMembers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Active Members:</span>
                        <span className="font-semibold text-green-600">{communityStats.activeMembers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Emergency Requests:</span>
                        <span className="font-semibold text-red-600">{communityStats.emergencyRequests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Job Postings:</span>
                        <span className="font-semibold text-blue-600">{communityStats.jobPostings}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors text-left">
                        <Users className="h-4 w-4 inline mr-2" />
                        Join WhatsApp Group
                      </button>
                      <button className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors text-left">
                        <Bell className="h-4 w-4 inline mr-2" />
                        Enable Notifications
                      </button>
                      <button className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors text-left">
                        <MessageSquare className="h-4 w-4 inline mr-2" />
                        Contact Core Team
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Bell className="h-6 w-6 text-yellow-600 mr-3" />
                    <h3 className="text-lg font-semibold text-gray-900">Recent Announcements</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4">
                      <p className="font-medium text-gray-900">Blood Donation Camp - December 25, 2024</p>
                      <p className="text-sm text-gray-600">Join us for our annual blood donation drive at Sion Hospital, Mumbai.</p>
                      <p className="text-xs text-gray-500 mt-2">Posted 2 days ago</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="font-medium text-gray-900">New Job Opportunity - Senior Developer</p>
                      <p className="text-sm text-gray-600">TechCorp India is hiring. Contact Rahul Sharma for referral.</p>
                      <p className="text-xs text-gray-500 mt-2">Posted 1 week ago</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberPortal;