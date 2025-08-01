import React, { useState } from 'react';
import { Shield, Users, DollarSign, AlertTriangle, CheckCircle, Clock, FileText, Scale } from 'lucide-react';

const RulesPage = () => {
  const [activeSection, setActiveSection] = useState('membership');

  const sections = [
    { id: 'membership', label: 'Membership Rules', icon: Users },
    { id: 'fund', label: 'Fund Management', icon: DollarSign },
    { id: 'conduct', label: 'Code of Conduct', icon: Shield },
    { id: 'operations', label: 'Operations', icon: FileText },
    { id: 'emergency', label: 'Emergency Protocol', icon: AlertTriangle },
    { id: 'governance', label: 'Governance', icon: Scale }
  ];

  const membershipRules = [
    {
      title: 'Invitation & Reference System',
      icon: Users,
      rules: [
        'All new members must be personally referred by an existing brotherhood member',
        'Referrer takes responsibility for vouching the character and integrity of the nominee',
        'Core committee approval required for all new memberships',
        'Verification process includes background check and personal interview',
        'Maximum 2 referrals per member per quarter to maintain quality'
      ]
    },
    {
      title: 'Membership Criteria',
      icon: CheckCircle,
      rules: [
        'Male candidates aged between 25-45 years',
        'Must be professionally active (employed, entrepreneur, or freelancer)',
        'Should have stable residence in Indian cities or towns',
        'Clean background with no criminal record',
        'Commitment to community values of Trust, Growth, and Action'
      ]
    },
    {
      title: 'Membership Obligations',
      icon: Shield,
      rules: [
        'Monthly contribution of ₹500 (non-negotiable)',
        'Active participation in community initiatives',
        'Maintaining confidentiality of member information',
        'Supporting fellow members during emergencies',
        'Regular engagement with brotherhood activities'
      ]
    }
  ];

  const fundRules = [
    {
      title: 'Contribution Guidelines',
      icon: DollarSign,
      rules: [
        'Fixed monthly contribution of ₹500 per member',
        'Payment due by 5th of every month',
        'Grace period of 10 days before late fee applies',
        'Late fee: ₹100 for delays beyond 15th of the month',
        'Auto-debit facility recommended for consistent payments'
      ]
    },
    {
      title: 'Fund Utilization',
      icon: FileText,
      rules: [
        'Emergency assistance: Up to ₹25,000 per case with core committee approval',
        'Medical emergencies: Priority approval within 24 hours',
        'Community projects: 30% of monthly collection allocated',
        'Administrative costs: Maximum 10% of total fund',
        'Reserve fund: Minimum 25% maintained at all times'
      ]
    },
    {
      title: 'Transparency & Reporting',
      icon: CheckCircle,
      rules: [
        'Monthly financial reports shared with all contributing members',
        'Annual audit by certified chartered accountant',
        'All transactions documented with proper receipts',
        'Member access to fund utilization details on request',
        'Quarterly fund review meetings with open discussion'
      ]
    }
  ];

  const conductRules = [
    {
      title: 'Brotherhood Values',
      icon: Shield,
      rules: [
        'Respect and support all fellow brothers regardless of background',
        'Maintain highest standards of personal and professional integrity',
        'No discrimination based on religion, caste, region, or economic status',
        'Confidentiality of personal matters shared within the community',
        'Zero tolerance for harassment, bullying, or inappropriate behavior'
      ]
    },
    {
      title: 'Communication Guidelines',
      icon: Users,
      rules: [
        'Professional and respectful communication in all interactions',
        'No sharing of member contact details without consent',
        'WhatsApp groups restricted to relevant community discussions',
        'No political discussions or propaganda in official channels',
        'Constructive feedback encouraged, personal attacks prohibited'
      ]
    },
    {
      title: 'Violation Consequences',
      icon: AlertTriangle,
      rules: [
        'First violation: Warning and counseling by core committee',
        'Second violation: Suspension from community activities for 30 days',
        'Third violation: Membership review with possible termination',
        'Serious violations: Immediate suspension pending investigation',
        'Appeal process available within 15 days of disciplinary action'
      ]
    }
  ];

  const operationRules = [
    {
      title: 'Meeting Protocols',
      icon: Clock,
      rules: [
        'Monthly community meetings scheduled on first Sunday',
        'Minimum 50% attendance required for important decisions',
        'Virtual participation allowed for outstation members',
        'Meeting minutes recorded and shared within 48 hours',
        'Special meetings called with 7-day advance notice'
      ]
    },
    {
      title: 'Decision Making',
      icon: Scale,
      rules: [
        'Majority vote required for fund utilization above ₹10,000',
        'Core committee decisions binding for day-to-day operations',
        'Member feedback mandatory for policy changes',
        '2/3rd majority needed for membership termination decisions',
        'Anonymous voting option available for sensitive matters'
      ]
    },
    {
      title: 'Documentation',
      icon: FileText,
      rules: [
        'All member information maintained in secure database',
        'Financial records preserved for minimum 7 years',
        'Meeting minutes and decision logs properly archived',
        'Annual compliance report submitted to relevant authorities',
        'Data privacy and protection measures strictly enforced'
      ]
    }
  ];

  const emergencyRules = [
    {
      title: 'Emergency Response Process',
      icon: AlertTriangle,
      rules: [
        'Emergency request submitted through official channels only',
        'SPOCs available 24/7 for medical, legal, and blood emergencies',
        'Response time: Maximum 30 minutes for acknowledgment',
        'Financial assistance approved within 4 hours for genuine cases',
        'Follow-up support provided until situation is resolved'
      ]
    },
    {
      title: 'Eligibility for Emergency Support',
      icon: CheckCircle,
      rules: [
        'Active member with up-to-date fund contributions',
        'Emergency must be genuine and verifiable',
        'Member or immediate family member affected',
        'Local resources exhausted before approaching brotherhood',
        'Willingness to provide necessary documentation'
      ]
    },
    {
      title: 'Support Limitations',
      icon: Shield,
      rules: [
        'Maximum ₹25,000 financial assistance per emergency',
        'One major emergency support per member per year',
        'Support not available for business losses or investments',
        'Legal issues arising from member\'s misconduct excluded',
        'Final decision on support rests with core committee'
      ]
    }
  ];

  const governanceRules = [
    {
      title: 'Core Committee Structure',
      icon: Users,
      rules: [
        'Core committee of 5-7 members elected by brotherhood',
        'Founder serves as permanent advisory member',
        'Committee members serve 2-year terms with re-election option',
        'Monthly committee meetings to review operations',
        'Committee decisions require majority consensus'
      ]
    },
    {
      title: 'Elections & Appointments',
      icon: Scale,
      rules: [
        'Annual elections held for core committee positions',
        'Nominations open 30 days before election date',
        'Candidates must have minimum 2 years active membership',
        'Secret ballot system for fair and transparent elections',
        'Election results announced within 48 hours of voting'
      ]
    },
    {
      title: 'Amendments & Changes',
      icon: FileText,
      rules: [
        'Rule amendments proposed by any member with 10+ supporter signatures',
        'Proposed changes discussed in monthly community meeting',
        '2/3rd majority vote required for rule modifications',
        'Major policy changes require 30-day notice period',
        'All changes documented and communicated to entire brotherhood'
      ]
    }
  ];

  const getRulesBySection = () => {
    switch (activeSection) {
      case 'membership':
        return membershipRules;
      case 'fund':
        return fundRules;
      case 'conduct':
        return conductRules;
      case 'operations':
        return operationRules;
      case 'emergency':
        return emergencyRules;
      case 'governance':
        return governanceRules;
      default:
        return membershipRules;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white bg-opacity-10 p-4 rounded-full">
                <Shield className="h-12 w-12 text-red-500" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">Community Rules & SOPs</h1>
            <p className="text-xl text-blue-100">
              Guidelines that ensure trust, integrity, and smooth operations of our brotherhood
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rule Categories</h3>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                        activeSection === section.id
                          ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="space-y-6">
              {getRulesBySection().map((ruleGroup, index) => {
                const Icon = ruleGroup.icon;
                return (
                  <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-6">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 ml-3">{ruleGroup.title}</h2>
                    </div>
                    
                    <div className="space-y-4">
                      {ruleGroup.rules.map((rule, ruleIndex) => (
                        <div key={ruleIndex} className="flex items-start space-x-3">
                          <div className="bg-green-100 rounded-full p-1 mt-1">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <p className="text-gray-700 leading-relaxed">{rule}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Important Notice */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mt-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
                <h3 className="text-lg font-semibold text-red-900">Important Notice</h3>
              </div>
              <div className="text-red-800 space-y-2">
                <p>
                  • All members are expected to thoroughly read and understand these rules before participating in brotherhood activities.
                </p>
                <p>
                  • Ignorance of rules will not be accepted as a valid excuse for violations.
                </p>
                <p>
                  • Rules are subject to updates based on community needs and feedback. Members will be notified of any changes.
                </p>
                <p>
                  • Questions about rules can be directed to core committee members for clarification.
                </p>
              </div>
            </div>

            {/* Acknowledgment */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-6">
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold text-blue-900">Rule Acknowledgment</h3>
              </div>
              <p className="text-blue-800 mb-4">
                By participating in brotherhood activities, you acknowledge that you have read, understood, and agree to abide by all community rules and standard operating procedures.
              </p>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-green-700 font-medium">You have acknowledged these rules as an active member</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RulesPage;