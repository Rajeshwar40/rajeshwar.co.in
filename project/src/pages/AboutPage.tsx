import React from 'react';
import { Shield, Users, Target, Award, MapPin, Calendar, Mail, Phone } from 'lucide-react';

const AboutPage = () => {
  const coreTeam = [
    {
      name: 'Rahul Sharma',
      role: 'Founder & Admin',
      location: 'Mumbai',
      expertise: 'Technology & Strategy',
      joinDate: 'January 2024',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Amit Kumar',
      role: 'Core Committee',
      location: 'Delhi',
      expertise: 'Operations & Finance',
      joinDate: 'February 2024',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Vikram Singh',
      role: 'Core Committee',
      location: 'Bangalore',
      expertise: 'Community & Relations',
      joinDate: 'February 2024',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const stats = [
    { label: 'Active Members', value: '150+', icon: Users },
    { label: 'Cities Covered', value: '25+', icon: MapPin },
    { label: 'Emergency Responses', value: '45+', icon: Shield },
    { label: 'Job Placements', value: '80+', icon: Award }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white bg-opacity-10 p-4 rounded-full">
                <Users className="h-12 w-12 text-red-500" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Our Brotherhood</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              A select community of driven men united by trust, committed to growth, and dedicated to meaningful action.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story & Vision</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in January 2024, Brotherhood - Kuch Zaroori Initiatives emerged from a simple yet powerful idea: 
                what if driven men across India could come together to support each other in both crisis and opportunity?
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Starting with just three founding members, we've grown into a trusted network of over 150 professionals 
                spanning 25+ cities. Our invitation-only approach ensures every member is personally vouched for, 
                maintaining the trust and quality that defines our community.
              </p>
              <p className="text-lg text-gray-600">
                Our vision is to build India's most trusted brotherhood network, where no member faces life's 
                challenges alone, and every member has access to opportunities for growth and impact.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-red-50 p-8 rounded-lg">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-900 p-3 rounded-full">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Mission</h3>
                    <p className="text-gray-600">Empowering men through trust-based support networks</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-red-600 p-3 rounded-full">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Community</h3>
                    <p className="text-gray-600">Invitation-only network of verified professionals</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-green-600 p-3 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Impact</h3>
                    <p className="text-gray-600">Measurable support in careers, emergencies, and growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide every decision and action</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <div className="bg-blue-900 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trust</h3>
              <p className="text-gray-600 mb-4">
                Every member is personally vouched for. We maintain complete transparency in fund usage, 
                decision-making, and member activities.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Verified member referrals</li>
                <li>• Transparent fund management</li>
                <li>• Confidential support system</li>
                <li>• Ethical decision making</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <div className="bg-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Growth</h3>
              <p className="text-gray-600 mb-4">
                We believe in collective growth through shared opportunities, knowledge exchange, 
                and mutual mentorship.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Career advancement support</li>
                <li>• Skill development programs</li>
                <li>• Business networking</li>
                <li>• Personal development</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <div className="bg-green-600 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Action</h3>
              <p className="text-gray-600 mb-4">
                We don't just talk - we act. From emergency response to community service, 
                we take meaningful action that creates real impact.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• 24/7 emergency response</li>
                <li>• Community social drives</li>
                <li>• Member crisis support</li>
                <li>• Charitable initiatives</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-blue-100">Numbers that reflect our commitment to the brotherhood</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white bg-opacity-10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-red-500" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-blue-100">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Core Committee</h2>
            <p className="text-lg text-gray-600">The founding members who lead and guide our brotherhood</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreTeam.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-red-600 font-semibold mb-2">{member.role}</p>
                <div className="space-y-1 text-sm text-gray-600 mb-4">
                  <div className="flex items-center justify-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{member.location}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Since {member.joinDate}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-600">Interested in joining? Contact our core team for reference and invitation</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">General Inquiries</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">brotherhood@kuchzaroori.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">+91 98765 43210</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Membership Process</h3>
              <div className="space-y-3 text-gray-600">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
                  <span>Connect with existing member</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
                  <span>Get referred to core team</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
                  <span>Complete verification process</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</div>
                  <span>Welcome to the brotherhood</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;