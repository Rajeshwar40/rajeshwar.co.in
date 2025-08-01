import React from 'react';
import { Shield, Users, Heart, Briefcase, DollarSign, ArrowRight, Phone, Stethoscope, Scale } from 'lucide-react';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-10 p-4 rounded-full">
                <Shield className="h-16 w-16 text-red-500" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              A Brotherhood Built on
              <span className="text-red-500"> Trust, Growth, and Action</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join an exclusive community of driven men across India, supporting each other through 
              emergencies, career growth, and meaningful social impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>Emergency Chain</span>
              </button>
              <button className="px-8 py-4 bg-white bg-opacity-10 hover:bg-opacity-20 text-white font-semibold rounded-lg transition-colors border border-white border-opacity-30 flex items-center justify-center space-x-2">
                <Briefcase className="h-5 w-5" />
                <span>Browse Jobs</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Access</h2>
            <p className="text-lg text-gray-600">Essential services for our brotherhood members</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Emergency Chain */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 ml-3">Emergency Chain</h3>
              </div>
              <p className="text-gray-600 mb-4">
                24/7 support network for medical, legal, and urgent assistance across all cities.
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2 bg-white rounded">
                  <Stethoscope className="h-5 w-5 text-red-600 mx-auto mb-1" />
                  <span className="text-xs text-gray-600">Medical</span>
                </div>
                <div className="text-center p-2 bg-white rounded">
                  <Scale className="h-5 w-5 text-red-600 mx-auto mb-1" />
                  <span className="text-xs text-gray-600">Legal</span>
                </div>
                <div className="text-center p-2 bg-white rounded">
                  <Heart className="h-5 w-5 text-red-600 mx-auto mb-1" />
                  <span className="text-xs text-gray-600">Blood</span>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-colors">
                Access Emergency Chain
              </button>
            </div>

            {/* Job Board */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Briefcase className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 ml-3">Job Board</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Exclusive job opportunities, referrals, and freelance gigs shared by brotherhood members.
              </p>
              <div className="bg-white rounded p-3 mb-4">
                <div className="text-sm text-gray-600">Latest Posts:</div>
                <div className="text-sm text-blue-600 font-medium">• Senior Developer - Mumbai</div>
                <div className="text-sm text-blue-600 font-medium">• Marketing Manager - Delhi</div>
                <div className="text-sm text-blue-600 font-medium">• Freelance Project - Remote</div>
              </div>
              <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors">
                Browse Opportunities
              </button>
            </div>

            {/* Fund Info */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 ml-3">Clan Fund</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Transparent community fund for emergencies, social drives, and member support.
              </p>
              <div className="bg-white rounded p-3 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Current Fund:</span>
                  <span className="text-lg font-bold text-green-600">₹1,25,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Monthly Contribution:</span>
                  <span className="text-sm font-medium text-gray-900">₹500</span>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md transition-colors">
                View Fund Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The foundation of our brotherhood</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-900 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Trust</h3>
              <p className="text-gray-600">
                Built on unwavering trust, transparency, and integrity in all our interactions and commitments.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Growth</h3>
              <p className="text-gray-600">
                Committed to personal and professional growth through mutual support and shared opportunities.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Action</h3>
              <p className="text-gray-600">
                Taking meaningful action to support each other and create positive impact in our communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Brotherhood?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            By invitation only. Connect with existing members or core team for your reference and invitation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center space-x-2">
              <span>Contact Core Team</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="px-8 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 text-white font-semibold rounded-lg transition-colors border border-white border-opacity-30">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;