import React, { useState } from 'react';
import PolicyCard from '../components/RecommendationCards/PolicyCard';
import PolicyComparison from '../components/RecommendationCards/PolicyComparison';

const Recommendations = ({ recommendations, onViewDetails }) => {
  const [selectedPolicies, setSelectedPolicies] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleSelectPolicy = (policyId) => {
    setSelectedPolicies(prev => {
      if (prev.includes(policyId)) {
        return prev.filter(id => id !== policyId);
      } else {
        return [...prev, policyId];
      }
    });
  };

  const handleCompare = () => {
    if (selectedPolicies.length >= 2) {
      setShowComparison(true);
    }
  };

  const selectedPoliciesData = recommendations.filter(policy => 
    selectedPolicies.includes(policy.id)
  );

  if (showComparison) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <button
              onClick={() => setShowComparison(false)}
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-4"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Recommendations
            </button>
            <h1 className="text-3xl font-display font-bold text-secondary-800 mb-2">
              Policy Comparison
            </h1>
            <p className="text-secondary-600">
              Compare your selected policies side by side
            </p>
          </div>
          <PolicyComparison policies={selectedPoliciesData} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-secondary-800 mb-4">
            Your Personalized Recommendations
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Based on your profile, we've found {recommendations.length} life insurance policies that match your needs and budget.
          </p>
        </div>

        {/* Comparison Controls */}
        {recommendations.length > 1 && (
          <div className="card p-6 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                  Compare Policies
                </h3>
                <p className="text-secondary-600">
                  Select 2 or more policies to compare them side by side
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-secondary-600">
                  {selectedPolicies.length} selected
                </span>
                <button
                  onClick={handleCompare}
                  disabled={selectedPolicies.length < 2}
                  className={`btn-primary ${selectedPolicies.length < 2 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Compare Selected
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {recommendations.map((policy, index) => (
            <div
              key={policy.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PolicyCard
                policy={policy}
                isSelected={selectedPolicies.includes(policy.id)}
                onSelect={() => handleSelectPolicy(policy.id)}
                onViewDetails={() => onViewDetails(policy.id)}
              />
            </div>
          ))}
        </div>

        {/* Summary Section */}
        <div className="mt-16 text-center">
          <div className="card p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-secondary-800 mb-4">
              Need Help Deciding?
            </h2>
            <p className="text-secondary-600 mb-6">
              Our insurance experts are here to help you choose the right policy for your unique situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Speak with an Expert
              </button>
              <button className="btn-secondary">
                Download Comparison Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
