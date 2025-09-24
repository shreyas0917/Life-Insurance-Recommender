import React from 'react';

const PolicyComparison = ({ policies }) => {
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

  const comparisonRows = [
    {
      label: 'Monthly Premium',
      getValue: (policy) => formatCurrency(policy.premium),
      highlight: 'lowest'
    },
    {
      label: 'Coverage Amount',
      getValue: (policy) => formatCurrency(policy.coverage),
      highlight: 'highest'
    },
    {
      label: 'Term Length',
      getValue: (policy) => policy.term,
      highlight: 'none'
    },
    {
      label: 'Company Rating',
      getValue: (policy) => (
        <div className="flex items-center space-x-1">
          {getRatingStars(policy.rating)}
          <span className="text-sm text-secondary-600 ml-1">({policy.rating})</span>
        </div>
      ),
      highlight: 'highest'
    },
    {
      label: 'Key Features',
      getValue: (policy) => (
        <ul className="space-y-1">
          {policy.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-secondary-600">
              <svg className="w-3 h-3 text-accent-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      ),
      highlight: 'none'
    }
  ];

  const getHighlightClass = (value, highlight, allValues) => {
    if (highlight === 'none') return '';
    
    if (highlight === 'lowest') {
      const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.-]+/g, '')) : value;
      const isLowest = allValues.every(v => {
        const otherValue = typeof v === 'string' ? parseFloat(v.replace(/[^0-9.-]+/g, '')) : v;
        return numericValue <= otherValue;
      });
      return isLowest ? 'bg-accent-50 text-accent-700 font-semibold' : '';
    }
    
    if (highlight === 'highest') {
      const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.-]+/g, '')) : value;
      const isHighest = allValues.every(v => {
        const otherValue = typeof v === 'string' ? parseFloat(v.replace(/[^0-9.-]+/g, '')) : v;
        return numericValue >= otherValue;
      });
      return isHighest ? 'bg-accent-50 text-accent-700 font-semibold' : '';
    }
    
    return '';
  };

  return (
    <div className="card-elevated overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
        <h2 className="text-2xl font-display font-bold mb-2">Policy Comparison</h2>
        <p className="text-primary-100">Compare your selected policies side by side</p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-secondary-200">
              <th className="text-left p-6 font-semibold text-secondary-800 bg-secondary-50">
                Features
              </th>
              {policies.map((policy) => (
                <th key={policy.id} className="text-center p-6 font-semibold text-secondary-800 bg-secondary-50 min-w-[250px]">
                  <div>
                    <h3 className="text-lg font-display font-bold text-secondary-800 mb-1">
                      {policy.name}
                    </h3>
                    <p className="text-primary-600 font-medium">{policy.company}</p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, index) => (
              <tr key={index} className="border-b border-secondary-100 hover:bg-secondary-50">
                <td className="p-6 font-medium text-secondary-700 bg-secondary-50">
                  {row.label}
                </td>
                {policies.map((policy) => {
                  const value = row.getValue(policy);
                  const allValues = policies.map(p => {
                    if (row.label === 'Monthly Premium') return p.premium;
                    if (row.label === 'Coverage Amount') return p.coverage;
                    if (row.label === 'Company Rating') return p.rating;
                    return value;
                  });
                  const highlightClass = getHighlightClass(value, row.highlight, allValues);
                  
                  return (
                    <td key={policy.id} className={`p-6 text-center ${highlightClass}`}>
                      {value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="p-6 bg-secondary-50 border-t border-secondary-200">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {policies.map((policy) => (
            <div key={policy.id} className="flex flex-col space-y-2">
              <button className="btn-primary">
                Get Quote - {policy.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PolicyComparison;
