import React, { useState } from 'react';
import { Phone, Briefcase, Heart, Users, AlertTriangle, Stethoscope, Scale, Droplet, MapPin, Calendar, Send, Plus } from 'lucide-react';

const InitiativesPage = () => {
  const [activeTab, setActiveTab] = useState('emergency');
  const [emergencyForm, setEmergencyForm] = useState({
    type: 'medical',
    location: '',
    description: '',
    urgency: 'high',
    contact: ''
  });
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'full-time',
    description: '',
    contact: ''
  });

  const emergencyContacts = {
    medical: [
      { name: 'Vishal Sharma', location: 'Kathua', specialty: 'Emergency Medicine', phone: '+91 9596954811' },
      { name: 'Tarun Sharma ', location: 'Kathua', specialty: 'General Physician', phone: '+91 9797317819' },
      { name: 'Navdeep Singh ', location: 'Kathua', specialty: 'General Help', phone: '+91888855522 ' }
    ],
    legal: [
      { name: 'Rohit Sharma', location: 'Kathua', specialty: 'Criminal Law', phone: '+91 98765 43211' },
      { name: 'Arjun Sambyal', location: 'Kathua', specialty: 'Civil Matters', phone: '+91 87654 32110' },
      { name: 'Chitranjan sambyal', location: 'Kathua', specialty: 'Corporate Law', phone: '+91 76543 21099' }
    ],
    blood: [
      { name: 'Rajeshwar singh', location: 'Kathua', bloodType: 'O+', phone: '+91 98765 43212' },
      { name: 'vikrant singh', location: 'Kathua', bloodType: 'B+', phone: '+91 87654 32111' },
      { name: 'Bhanu Pratap singh', location: 'jammu', bloodType: 'A+', phone: '+91 76543 21100' },
      { name: 'Rahul Andotra', location: 'Kathua', bloodType: 'O+', phone: '+91 98765 43212' },
      { name: 'Banu', location: 'Kathua', bloodType: 'B+', phone: '+91 87654 32111' },
      { name: 'Sanjay singh', location: 'jammu', bloodType: 'A+', phone: '+91 76543 21100' },
      { name: 'Shivanshu Sharma', location: 'Kathua', bloodType: 'O+', phone: '+91 98765 43212' },
      { name: 'Mohit Sharma', location: 'Kathua', bloodType: 'B+', phone: '+91 87654 32111' },
      { name: 'Neha Rajput', location: 'jammu', bloodType: 'A+', phone: '+91 76543 21100' },
      
    ]
  };

  const jobListings = [
    {
      id: 1,
      title: 'Senior Software Developer',
      company: 'TechCorp India',
      location: 'Mumbai',
      type: 'Full-time',
      salary: '₹18-25 LPA',
      postedBy: 'Rahul Sharma',
      postedDate: '2024-12-15',
      description: 'Looking for experienced React/Node.js developer for fintech project.',
      applicants: 12
    },
    {
      id: 2,
      title: 'Marketing Manager',
      company: 'StartupXYZ',
      location: 'Bangalore',
      type: 'Full-time',
      salary: '₹12-18 LPA',
      postedBy: 'Amit Kumar',
      postedDate: '2024-12-14',
      description: 'Digital marketing role with focus on B2B growth and lead generation.',
      applicants: 8
    },
    {
      id: 3,
      title: 'Freelance UI/UX Design',
      company: 'Design Studio',
      location: 'Remote',
      type: 'Freelance',
      salary: '₹50,000/project',
      postedBy: 'Vikram Singh',
      postedDate: '2024-12-13',
      description: 'Mobile app redesign project, 3-month timeline.',
      applicants: 5
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Blood Donation Camp',
      date: '2024-12-25',
      location: 'Mumbai - Sion Hospital',
      type: 'charity',
      volunteers: 25,
      target: 50,
      description: 'Annual blood donation drive in partnership with local hospital.'
    },
    {
      id: 2,
      title: 'Free Medical Camp',
      date: '2024-12-30',
      location: 'Delhi - Community Center',
      type: 'medical',
      volunteers: 15,
      target: 30,
      description: 'General health checkup and consultation for underprivileged families.'
    },
    {
      id: 3,
      title: 'Education Material Drive',
      date: '2025-01-05',
      location: 'Pune - NGO Center',
      type: 'education',
      volunteers: 20,
      target: 40,
      description: 'Collecting and distributing books and stationery for rural schools.'
    }
  ];

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Emergency request submitted! You will be contacted within 15 minutes.');
    setEmergencyForm({ type: 'medical', location: '', description: '', urgency: 'high', contact: '' });
  };

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Job posting submitted for review! It will be published after core team approval.');
    setJobForm({ title: '', company: '', location: '', type: 'full-time', description: '', contact: '' });
  };

  const tabs = [
    { id: 'emergency', label: 'Emergency Chain', icon: AlertTriangle },
    { id: 'jobs', label: 'Job Board', icon: Briefcase },
    { id: 'matrimonial', label: 'Matrimonial', icon: Heart },
    { id: 'charity', label: 'Social Drives', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Brotherhood Initiatives</h1>
            <p className="text-xl text-blue-100">Supporting each other through every challenge and opportunity</p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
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
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Emergency Chain Tab */}
        {activeTab === 'emergency' && (
          <div className="space-y-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Emergency Response Chain</h2>
              </div>
              <p className="text-gray-600 mb-6">
                24/7 support network for medical, legal, and urgent assistance. Our verified SPOCs are ready to help across all major cities.
              </p>
              
              {/* Emergency Form */}
              <div className="bg-white rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Emergency Assistance</h3>
                <form onSubmit={handleEmergencySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Type</label>
                      <select
                        value={emergencyForm.type}
                        onChange={(e) => setEmergencyForm({...emergencyForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <option value="medical">Medical Emergency</option>
                        <option value="legal">Legal Assistance</option>
                        <option value="blood">Blood Requirement</option>
                        <option value="other">Other Emergency</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        value={emergencyForm.location}
                        onChange={(e) => setEmergencyForm({...emergencyForm, location: e.target.value})}
                        placeholder="City, Area"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={emergencyForm.description}
                      onChange={(e) => setEmergencyForm({...emergencyForm, description: e.target.value})}
                      placeholder="Describe the emergency situation..."
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                      <select
                        value={emergencyForm.urgency}
                        onChange={(e) => setEmergencyForm({...emergencyForm, urgency: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <option value="critical">Critical (Immediate)</option>
                        <option value="high">High (Within 1 hour)</option>
                        <option value="medium">Medium (Within 4 hours)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
                      <input
                        type="tel"
                        value={emergencyForm.contact}
                        onChange={(e) => setEmergencyForm({...emergencyForm, contact: e.target.value})}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-colors flex items-center justify-center space-x-2"
                  >
                    <Send className="h-5 w-5" />
                    <span>Submit Emergency Request</span>
                  </button>
                </form>
              </div>

              {/* Emergency Contacts */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Stethoscope className="h-6 w-6 text-red-600 mr-2" />
                    <h3 className="text-lg font-semibold">Medical SPOCs</h3>
                  </div>
                  <div className="space-y-3">
                    {emergencyContacts.medical.map((contact, index) => (
                      <div key={index} className="border-b border-gray-200 pb-2 last:border-b-0">
                        <div className="font-medium text-gray-900">{contact.name}</div>
                        <div className="text-sm text-gray-600">{contact.specialty}</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {contact.location}
                        </div>
                        <div className="text-sm text-blue-600">{contact.phone}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Scale className="h-6 w-6 text-red-600 mr-2" />
                    <h3 className="text-lg font-semibold">Legal SPOCs</h3>
                  </div>
                  <div className="space-y-3">
                    {emergencyContacts.legal.map((contact, index) => (
                      <div key={index} className="border-b border-gray-200 pb-2 last:border-b-0">
                        <div className="font-medium text-gray-900">{contact.name}</div>
                        <div className="text-sm text-gray-600">{contact.specialty}</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {contact.location}
                        </div>
                        <div className="text-sm text-blue-600">{contact.phone}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Droplet className="h-6 w-6 text-red-600 mr-2" />
                    <h3 className="text-lg font-semibold">Blood Donors</h3>
                  </div>
                  <div className="space-y-3">
                    {emergencyContacts.blood.map((contact, index) => (
                      <div key={index} className="border-b border-gray-200 pb-2 last:border-b-0">
                        <div className="font-medium text-gray-900">{contact.name}</div>
                        <div className="text-sm text-gray-600">Blood Type: {contact.bloodType}</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {contact.location}
                        </div>
                        <div className="text-sm text-blue-600">{contact.phone}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Job Board Tab */}
        {activeTab === 'jobs' && (
          <div className="space-y-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Briefcase className="h-6 w-6 text-blue-600 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-900">Job & Opportunity Board</h2>
                </div>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Post Job</span>
                </button>
              </div>
              <p className="text-gray-600 mb-6">
                Exclusive job opportunities, referrals, and freelance gigs shared by brotherhood members.
              </p>

              {/* Job Posting Form */}
              <div className="bg-white rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Post New Opportunity</h3>
                <form onSubmit={handleJobSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                      <input
                        type="text"
                        value={jobForm.title}
                        onChange={(e) => setJobForm({...jobForm, title: e.target.value})}
                        placeholder="e.g., Senior Software Developer"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <input
                        type="text"
                        value={jobForm.company}
                        onChange={(e) => setJobForm({...jobForm, company: e.target.value})}
                        placeholder="Company name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        value={jobForm.location}
                        onChange={(e) => setJobForm({...jobForm, location: e.target.value})}
                        placeholder="City or Remote"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                      <select
                        value={jobForm.type}
                        onChange={(e) => setJobForm({...jobForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="full-time">Full-time</option>
                        <option value="part-time">Part-time</option>
                        <option value="freelance">Freelance</option>
                        <option value="contract">Contract</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                    <textarea
                      value={jobForm.description}
                      onChange={(e) => setJobForm({...jobForm, description: e.target.value})}
                      placeholder="Job requirements, responsibilities, and benefits..."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Information</label>
                    <input
                      type="text"
                      value={jobForm.contact}
                      onChange={(e) => setJobForm({...jobForm, contact: e.target.value})}
                      placeholder="Email or phone for applications"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors flex items-center justify-center space-x-2"
                  >
                    <Send className="h-5 w-5" />
                    <span>Submit Job Posting</span>
                  </button>
                </form>
              </div>

              {/* Job Listings */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Current Opportunities</h3>
                {jobListings.map((job) => (
                  <div key={job.id} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900">{job.title}</h4>
                        <p className="text-lg text-blue-600 font-medium">{job.company}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {job.location}
                      </div>
                      <span className="px-2 py-1 bg-gray-100 rounded">{job.type}</span>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {job.postedDate}
                      </div>
                      <span>{job.applicants} applicants</span>
                    </div>
                    <p className="text-gray-600 mb-4">{job.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Posted by: {job.postedBy}</span>
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Matrimonial Tab */}
        {activeTab === 'matrimonial' && (
          <div className="space-y-8">
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Heart className="h-6 w-6 text-pink-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Matrimonial & Family Networking</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Private section for matrimonial connections and family networking within our trusted brotherhood community.
              </p>
              
              <div className="bg-white rounded-lg p-8 text-center">
                <Heart className="h-16 w-16 text-pink-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Access-Controlled Section</h3>
                <p className="text-gray-600 mb-6">
                  This section requires special access permissions. Contact the core team to enable matrimonial networking features for your profile.
                </p>
                <div className="space-y-4">
                  <div className="bg-pink-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Features Available:</h4>
                    <ul className="text-sm text-gray-600 space-y-1 text-left">
                      <li>• Verified profiles of brotherhood members and their families</li>
                      <li>• Privacy-first approach with controlled information sharing</li>
                      <li>• Facilitated introductions through mutual connections</li>
                      <li>• Guidance on cultural compatibility and family values</li>
                    </ul>
                  </div>
                  <button className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-md transition-colors">
                    Request Access
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Social Drives Tab */}
        {activeTab === 'charity' && (
          <div className="space-y-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Users className="h-6 w-6 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Charity & Social Drives</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Join hands with your brotherhood to create meaningful social impact through organized charity drives and community service.
              </p>

              {/* Upcoming Events */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="bg-white rounded-lg p-6 border border-gray-200">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900">{event.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-2">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {event.date}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {event.location}
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                        event.type === 'charity' ? 'bg-red-100 text-red-800' :
                        event.type === 'medical' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {event.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">{event.volunteers}</span> volunteers signed up 
                        <span className="text-gray-400"> / {event.target} needed</span>
                      </div>
                      <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors">
                        Volunteer Now
                      </button>
                    </div>
                    <div className="mt-3">
                      <div className="bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${(event.volunteers / event.target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Impact Statistics */}
              <div className="bg-white rounded-lg p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Our Social Impact</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">25+</div>
                    <div className="text-sm text-gray-600">Events Organized</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                    <div className="text-sm text-gray-600">Lives Impacted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">₹2.5L</div>
                    <div className="text-sm text-gray-600">Funds Raised</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">200+</div>
                    <div className="text-sm text-gray-600">Volunteer Hours</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InitiativesPage;