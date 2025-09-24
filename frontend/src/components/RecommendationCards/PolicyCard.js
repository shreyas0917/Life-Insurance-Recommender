import React from 'react';

const PolicyCard = ({ policy, isSelected, onSelect, onViewDetails }) => {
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
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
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
        <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <div className={`card-elevated p-6 h-full flex flex-col transition-all duration-300 ${
      isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : 'hover:scale-105'
    }`}>
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-display font-bold text-secondary-800 mb-1">
            {policy.name}
          </h3>
          <p className="text-primary-600 font-medium">{policy.company}</p>
        </div>
        <div className="flex items-center space-x-1">
          {getRatingStars(policy.rating)}
          <span className="text-sm text-secondary-600 ml-1">({policy.rating})</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="text-3xl font-display font-bold text-secondary-800 mb-1">
          {formatCurrency(policy.premium)}
        </div>
        <div className="text-secondary-600">per month</div>
      </div>

      {/* Coverage Details */}
      <div className="mb-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-secondary-600">Coverage Amount</span>
          <span className="font-semibold text-secondary-800">
            {formatCurrency(policy.coverage)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-secondary-600">Term Length</span>
          <span className="font-semibold text-secondary-800">{policy.term}</span>
        </div>
      </div>

      {/* Features */}
      <div className="mb-6 flex-1">
        <h4 className="font-semibold text-secondary-800 mb-3">Key Features</h4>
        <ul className="space-y-2">
          {policy.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-secondary-600">
              <svg className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
          {policy.features.length > 3 && (
            <li className="text-sm text-primary-600 font-medium">
              +{policy.features.length - 3} more features
            </li>
          )}
        </ul>
      </div>

      {/* Description */}
      <div className="mb-6">
        <p className="text-sm text-secondary-600 leading-relaxed">
          {policy.description}
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={onViewDetails}
          className="btn-primary w-full"
        >
          View Details
        </button>
        
        <button className="btn-secondary w-full">
          Get Quote
        </button>
      </div>

      {/* Popular Badge */}
      {policy.rating >= 4.7 && (
        <div className="absolute top-4 right-4">
          <span className="bg-accent-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Popular
          </span>
        </div>
      )}
    </div>
  );
};

export default PolicyCard;
