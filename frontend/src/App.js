import React, { useState } from 'react';
import './App.css';
import Home from './pages/Home';
import Recommendations from './pages/Recommendations';
import PolicyDetails from './pages/PolicyDetails';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({});
  const [recommendations, setRecommendations] = useState([]);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const handleFormSubmit = (data) => {
    setFormData(data);
    // Simulate API call to get recommendations
    const mockRecommendations = [
      {
        id: 1,
        name: "Term Life Insurance",
        company: "SecureLife",
        premium: 45,
        coverage: 500000,
        term: "20 years",
        features: ["Death benefit", "Accelerated death benefit", "Convertible"],
        rating: 4.8,
        description: "Affordable term life insurance with comprehensive coverage and flexible options."
      },
      {
        id: 2,
        name: "Whole Life Insurance",
        company: "LifetimeGuard",
        premium: 120,
        coverage: 300000,
        term: "Lifetime",
        features: ["Death benefit", "Cash value accumulation", "Dividends", "Guaranteed premiums"],
        rating: 4.6,
        description: "Permanent life insurance with cash value growth and guaranteed benefits."
      },
      {
        id: 3,
        name: "Universal Life Insurance",
        company: "FlexiLife",
        premium: 85,
        coverage: 400000,
        term: "Flexible",
        features: ["Death benefit", "Flexible premiums", "Cash value", "Investment options"],
        rating: 4.7,
        description: "Flexible universal life insurance with adjustable premiums and benefits."
      }
    ];
    setRecommendations(mockRecommendations);
    navigateTo('recommendations');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onGetStarted={() => navigateTo('form')} onFormSubmit={handleFormSubmit} />;
      case 'recommendations':
        return <Recommendations recommendations={recommendations} onViewDetails={(id) => navigateTo(`policy-${id}`)} />;
      case 'policy-1':
      case 'policy-2':
      case 'policy-3':
        const policyId = parseInt(currentPage.split('-')[1]);
        const policy = recommendations.find(r => r.id === policyId);
        return <PolicyDetails policy={policy} onBack={() => navigateTo('recommendations')} />;
      default:
        return <Home onGetStarted={() => navigateTo('form')} onFormSubmit={handleFormSubmit} />;
    }
  };

  return (
    <div className="App min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-secondary-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-display font-bold text-primary-600">
                  LifeGuard
                </h1>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button
                  onClick={() => navigateTo('home')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === 'home' 
                      ? 'text-primary-600 bg-primary-50' 
                      : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  Home
                </button>
                {recommendations.length > 0 && (
                  <button
                    onClick={() => navigateTo('recommendations')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === 'recommendations' 
                        ? 'text-primary-600 bg-primary-50' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`}
                  >
                    Recommendations
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-secondary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-display font-semibold mb-4">LifeGuard</h3>
              <p className="text-secondary-300">
                Your trusted partner in finding the perfect life insurance policy tailored to your needs.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => navigateTo('home')} className="text-secondary-300 hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => navigateTo('recommendations')} className="text-secondary-300 hover:text-white transition-colors">Recommendations</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Contact</h4>
              <p className="text-secondary-300">support@lifeguard.com</p>
              <p className="text-secondary-300">+91 98765 43210</p>
            </div>
          </div>
          <div className="border-t border-secondary-700 mt-8 pt-8 text-center">
            <p className="text-secondary-400">&copy; 2025 LifeGuard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
