import React, { useState, useEffect } from 'react';
import { Shield, Users, Heart, Briefcase, DollarSign, Menu, X, LogIn, LogOut, UserCheck, AlertTriangle } from 'lucide-react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import InitiativesPage from './pages/InitiativesPage';
import FundPage from './pages/FundPage';
import RulesPage from './pages/RulesPage';
import MemberPortal from './pages/MemberPortal';
import AdminDashboard from './pages/AdminDashboard';
import LoginModal from './components/LoginModal';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'member' | 'admin' | 'core';
  joinDate: string;
  fundContribution: number;
  referredBy?: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Sample users for demo
  const sampleUsers: User[] = [
    {
      id: '1',
      name: 'Rahul Sharma',
      email: 'rahul@brotherhood.com',
      phone: '+91 98765 43210',
      role: 'admin',
      joinDate: '2024-01-15',
      fundContribution: 6000,
      referredBy: 'Founding Member'
    },
    {
      id: '2',
      name: 'Amit Kumar',
      email: 'amit@brotherhood.com',
      phone: '+91 87654 32109',
      role: 'core',
      joinDate: '2024-02-01',
      fundContribution: 4500,
      referredBy: 'Rahul Sharma'
    },
    {
      id: '3',
      name: 'Vikash Singh',
      email: 'vikash@brotherhood.com',
      phone: '+91 76543 21098',
      role: 'member',
      joinDate: '2024-03-10',
      fundContribution: 3000,
      referredBy: 'Amit Kumar'
    }
  ];

  const handleLogin = (email: string, password: string) => {
    // Demo login - in real app, this would be API call
    const foundUser = sampleUsers.find(u => u.email === email);
    if (foundUser && password === 'brotherhood123') {
      setUser(foundUser);
      setShowLoginModal(false);
      setCurrentPage('member-portal');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Shield },
    { id: 'about', label: 'About', icon: Users },
    { id: 'initiatives', label: 'Initiatives', icon: Heart },
    { id: 'fund', label: 'Clan Fund', icon: DollarSign },
    { id: 'rules', label: 'Rules', icon: UserCheck }
  ];

  const memberNavItems = [
    { id: 'member-portal', label: 'Member Portal', icon: UserCheck }
  ];

  const adminNavItems = [
    { id: 'admin-dashboard', label: 'Admin Dashboard', icon: AlertTriangle }
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'initiatives':
        return <InitiativesPage />;
      case 'fund':
        return <FundPage />;
      case 'rules':
        return <RulesPage />;
      case 'member-portal':
        return user ? <MemberPortal user={user} /> : <HomePage />;
      case 'admin-dashboard':
        return user && (user.role === 'admin' || user.role === 'core') ? 
          <AdminDashboard user={user} users={sampleUsers} /> : <HomePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-red-500" />
              <div>
                <h1 className="text-xl font-bold">Brotherhood</h1>
                <p className="text-xs text-blue-200">Kuch Zaroori Initiatives</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? 'bg-blue-700 text-white'
                        : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              {/* Member/Admin Navigation */}
              {user && (
                <>
                  {memberNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setCurrentPage(item.id)}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          currentPage === item.id
                            ? 'bg-blue-700 text-white'
                            : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                  
                  {(user.role === 'admin' || user.role === 'core') && adminNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setCurrentPage(item.id)}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          currentPage === item.id
                            ? 'bg-red-600 text-white'
                            : 'text-blue-100 hover:bg-red-700 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </>
              )}

              {/* Login/Logout */}
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-blue-200">Welcome, {user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-3 py-2 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-700 hover:bg-blue-600 rounded-md text-sm font-medium transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Member Login</span>
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-blue-100 hover:text-white p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-blue-800">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-3 py-3 text-left rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? 'bg-blue-700 text-white'
                        : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {user && (
                <>
                  {memberNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setCurrentPage(item.id);
                          setIsMenuOpen(false);
                        }}
                        className={`flex items-center space-x-3 w-full px-3 py-3 text-left rounded-md text-sm font-medium transition-colors ${
                          currentPage === item.id
                            ? 'bg-blue-700 text-white'
                            : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  {(user.role === 'admin' || user.role === 'core') && adminNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setCurrentPage(item.id);
                          setIsMenuOpen(false);
                        }}
                        className={`flex items-center space-x-3 w-full px-3 py-3 text-left rounded-md text-sm font-medium transition-colors ${
                          currentPage === item.id
                            ? 'bg-red-600 text-white'
                            : 'text-blue-100 hover:bg-red-700 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </>
              )}

              <div className="pt-4 mt-4 border-t border-blue-800">
                {user ? (
                  <div className="space-y-2">
                    <p className="px-3 text-sm text-blue-200">Welcome, {user.name}</p>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 w-full px-3 py-3 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-3 w-full px-3 py-3 bg-blue-700 hover:bg-blue-600 rounded-md text-sm font-medium transition-colors"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Member Login</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-8 w-8 text-red-500" />
                <div>
                  <h3 className="text-xl font-bold">Brotherhood</h3>
                  <p className="text-sm text-gray-400">Kuch Zaroori Initiatives</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                A Brotherhood Built on Trust, Growth, and Action.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setCurrentPage('initiatives')} className="hover:text-white transition-colors">Emergency Chain</button></li>
                <li><button onClick={() => setCurrentPage('initiatives')} className="hover:text-white transition-colors">Job Board</button></li>
                <li><button onClick={() => setCurrentPage('fund')} className="hover:text-white transition-colors">Fund Info</button></li>
                <li><button onClick={() => setCurrentPage('rules')} className="hover:text-white transition-colors">Community Rules</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 mb-2">For brotherhood inquiries:</p>
              <p className="text-gray-400">brotherhood@kuchzaroori.com</p>
              <p className="text-gray-400">+91 98765 43210</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Brotherhood - Kuch Zaroori Initiatives. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

export default App;