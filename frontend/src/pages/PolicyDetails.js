import React from 'react';

const PolicyDetails = ({ policy, onBack }) => {
  if (!policy) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-secondary-800 mb-4">
            Policy Not Found
          </h1>
          <button onClick={onBack} className="btn-primary">
            Back to Recommendations
          </button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount) => {
    // Format Indian Rupees
    if (amount >= 10000000) { // 1 crore or more
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) { // 1 lakh or more
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
  };

  const getRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="half-star">
              <stop offset="50%" stopColor="currentColor"/>
              <stop offset="50%" stopColor="transparent"/>
            </linearGradient>
          </defs>
          <path fill="url(#half-star)" d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-5 h-5 text-gray-300 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-6"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Recommendations
          </button>
          
          <div className="card-elevated p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-display font-bold text-secondary-800 mb-2">
                  {policy.name}
                </h1>
                <p className="text-xl text-primary-600 font-medium mb-4">{policy.company}</p>
                <div className="flex items-center space-x-1 mb-4">
                  {getRatingStars(policy.rating)}
                  <span className="text-lg text-secondary-600 ml-2">({policy.rating}/5)</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-display font-bold text-secondary-800 mb-1">
                  {formatCurrency(policy.premium)}
                </div>
                <div className="text-secondary-600">per month</div>
              </div>
            </div>
            
            <p className="text-lg text-secondary-600 leading-relaxed">
              {policy.description}
            </p>
          </div>
        </div>

        {/* Simple Policy Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="text-2xl font-display font-bold text-secondary-800 mb-6">
              Policy Information
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-secondary-200">
                <span className="text-secondary-600 font-medium">Monthly Premium</span>
                <span className="text-xl font-bold text-primary-600">{formatCurrency(policy.premium)}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-secondary-200">
                <span className="text-secondary-600 font-medium">Coverage Amount</span>
                <span className="text-xl font-bold text-primary-600">{formatCurrency(policy.coverage)}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-secondary-200">
                <span className="text-secondary-600 font-medium">Term Length</span>
                <span className="text-xl font-bold text-primary-600">{policy.term}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-secondary-600 font-medium">Company Rating</span>
                <div className="flex items-center space-x-1">
                  {getRatingStars(policy.rating)}
                  <span className="text-lg font-bold text-primary-600 ml-2">({policy.rating})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="card p-6">
            <h2 className="text-2xl font-display font-bold text-secondary-800 mb-6">
              Policy Features
            </h2>
            <div className="space-y-3">
              {policy.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-accent-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-secondary-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary px-8 py-3 text-lg">
            Get Quote
          </button>
          <button className="btn-secondary px-8 py-3 text-lg">
            Contact: +91 98765 43210
          </button>
        </div>
      </div>
    </div>
  );
};

export default PolicyDetails;
