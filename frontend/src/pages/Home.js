import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import MultiStepForm from '../components/MultiStepForm';

const Home = ({ onGetStarted, onFormSubmit }) => {
  const [showForm, setShowForm] = useState(false);

  const handleGetStarted = () => {
    setShowForm(true);
    onGetStarted();
  };

  const handleFormSubmit = (data) => {
    onFormSubmit(data);
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <button
              onClick={() => setShowForm(false)}
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-4"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </button>
            <h1 className="text-3xl font-display font-bold text-secondary-800 mb-2">
              Get Your Personalized Life Insurance Recommendations
            </h1>
            <p className="text-secondary-600">
              Answer a few questions to receive tailored insurance options
            </p>
          </div>
          <MultiStepForm onSubmit={handleFormSubmit} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <HeroSection onGetStarted={handleGetStarted} />
      
      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-secondary-800 mb-4">
              Why Choose LifeGuard?
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              We make finding the perfect life insurance policy simple, transparent, and personalized to your unique needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 card hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary-800 mb-4">
                Personalized Recommendations
              </h3>
              <p className="text-secondary-600">
                Our AI-powered system analyzes your specific needs and provides tailored insurance recommendations.
              </p>
            </div>
            
            <div className="text-center p-8 card hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary-800 mb-4">
                Fast & Easy Process
              </h3>
              <p className="text-secondary-600">
                Get your recommendations in minutes with our streamlined questionnaire and instant results.
              </p>
            </div>
            
            <div className="text-center p-8 card hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary-800 mb-4">
                Secure & Private
              </h3>
              <p className="text-secondary-600">
                Your personal information is protected with bank-level security and never shared without your consent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-secondary-800 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-secondary-600">
              Get your personalized life insurance recommendations in just 3 simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-display font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary-800 mb-4">
                Answer Questions
              </h3>
              <p className="text-secondary-600">
                Complete our quick questionnaire about your lifestyle, health, and financial goals.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-display font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary-800 mb-4">
                Get Recommendations
              </h3>
              <p className="text-secondary-600">
                Receive personalized insurance recommendations tailored to your specific needs.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-display font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary-800 mb-4">
                Compare & Choose
              </h3>
              <p className="text-secondary-600">
                Compare different policies side-by-side and choose the one that fits your budget and needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 via-orange-700 to-red-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold mb-6">
            Ready to Find Your Perfect Life Insurance?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied Indian families who found their ideal coverage with LifeGuard.
          </p>
          <button
            onClick={handleGetStarted}
            className="bg-white text-amber-600 hover:bg-amber-50 font-semibold py-4 px-8 rounded-lg text-lg shadow-large hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
