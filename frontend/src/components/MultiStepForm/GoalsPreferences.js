import React, { useState } from 'react';

const GoalsPreferences = ({ data, onNext, onPrevious, isFirstStep, isLastStep }) => {
  const [formData, setFormData] = useState({
    coverageAmount: data.coverageAmount || '',
    premiumBudget: data.premiumBudget || '',
    policyType: data.policyType || [],
    termLength: data.termLength || '',
    additionalFeatures: data.additionalFeatures || [],
    riskTolerance: data.riskTolerance || '',
    priorityGoals: data.priorityGoals || [],
    timeline: data.timeline || '',
  });

  const [errors, setErrors] = useState({});

  const policyTypeOptions = [
    'Term Life Insurance',
    'Whole Life Insurance',
    'Universal Life Insurance',
    'Variable Life Insurance',
    'No preference'
  ];

  const additionalFeaturesOptions = [
    'Accelerated Death Benefit',
    'Waiver of Premium',
    'Convertible Policy',
    'Cash Value Accumulation',
    'Dividend Options',
    'Long-term Care Rider',
    'Disability Income Rider'
  ];

  const priorityGoalsOptions = [
    'Maximum Coverage',
    'Lowest Premium',
    'Cash Value Growth',
    'Flexible Premiums',
    'Guaranteed Benefits',
    'Investment Options',
    'Tax Benefits'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCheckboxChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: prev[name].includes(value)
        ? prev[name].filter(item => item !== value)
        : [...prev[name], value]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.coverageAmount) newErrors.coverageAmount = 'Coverage amount is required';
    if (!formData.premiumBudget) newErrors.premiumBudget = 'Premium budget is required';
    if (!formData.riskTolerance) newErrors.riskTolerance = 'Risk tolerance is required';
    if (!formData.timeline) newErrors.timeline = 'Timeline is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onNext(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="form-label">Desired Coverage Amount *</label>
          <select
            name="coverageAmount"
            value={formData.coverageAmount}
            onChange={handleChange}
            className={`form-input ${errors.coverageAmount ? 'border-red-500' : ''}`}
          >
            <option value="">Select coverage amount</option>
            <option value="10lakh-25lakh">₹10 Lakhs - ₹25 Lakhs</option>
            <option value="25lakh-50lakh">₹25 Lakhs - ₹50 Lakhs</option>
            <option value="50lakh-75lakh">₹50 Lakhs - ₹75 Lakhs</option>
            <option value="75lakh-1crore">₹75 Lakhs - ₹1 Crore</option>
            <option value="1crore-1.5crore">₹1 Crore - ₹1.5 Crore</option>
            <option value="1.5crore-2crore">₹1.5 Crore - ₹2 Crore</option>
            <option value="over-2crore">Over ₹2 Crore</option>
          </select>
          {errors.coverageAmount && <p className="text-red-500 text-sm mt-1">{errors.coverageAmount}</p>}
        </div>

        <div>
          <label className="form-label">Monthly Premium Budget *</label>
          <select
            name="premiumBudget"
            value={formData.premiumBudget}
            onChange={handleChange}
            className={`form-input ${errors.premiumBudget ? 'border-red-500' : ''}`}
          >
            <option value="">Select premium budget</option>
            <option value="under-2000">Under ₹2,000</option>
            <option value="2000-5000">₹2,000 - ₹5,000</option>
            <option value="5000-8000">₹5,000 - ₹8,000</option>
            <option value="8000-12000">₹8,000 - ₹12,000</option>
            <option value="12000-20000">₹12,000 - ₹20,000</option>
            <option value="20000-30000">₹20,000 - ₹30,000</option>
            <option value="over-30000">Over ₹30,000</option>
          </select>
          {errors.premiumBudget && <p className="text-red-500 text-sm mt-1">{errors.premiumBudget}</p>}
        </div>
      </div>

      <div>
        <label className="form-label">Preferred Policy Types</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {policyTypeOptions.map(type => (
            <label key={type} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.policyType.includes(type)}
                onChange={() => handleCheckboxChange('policyType', type)}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label">Preferred Term Length</label>
        <select
          name="termLength"
          value={formData.termLength}
          onChange={handleChange}
          className="form-input"
        >
          <option value="">Select term length</option>
          <option value="10-years">10 years</option>
          <option value="15-years">15 years</option>
          <option value="20-years">20 years</option>
          <option value="25-years">25 years</option>
          <option value="30-years">30 years</option>
          <option value="permanent">Permanent (Whole Life)</option>
          <option value="flexible">Flexible (Universal Life)</option>
        </select>
      </div>

      <div>
        <label className="form-label">Additional Features of Interest</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {additionalFeaturesOptions.map(feature => (
            <label key={feature} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.additionalFeatures.includes(feature)}
                onChange={() => handleCheckboxChange('additionalFeatures', feature)}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">{feature}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label">Risk Tolerance *</label>
        <select
          name="riskTolerance"
          value={formData.riskTolerance}
          onChange={handleChange}
          className={`form-input ${errors.riskTolerance ? 'border-red-500' : ''}`}
        >
          <option value="">Select risk tolerance</option>
          <option value="conservative">Conservative - Guaranteed benefits only</option>
          <option value="moderate">Moderate - Some investment risk acceptable</option>
          <option value="aggressive">Aggressive - Higher risk for potential returns</option>
        </select>
        {errors.riskTolerance && <p className="text-red-500 text-sm mt-1">{errors.riskTolerance}</p>}
      </div>

      <div>
        <label className="form-label">Priority Goals</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {priorityGoalsOptions.map(goal => (
            <label key={goal} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.priorityGoals.includes(goal)}
                onChange={() => handleCheckboxChange('priorityGoals', goal)}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">{goal}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label">When do you need coverage? *</label>
        <select
          name="timeline"
          value={formData.timeline}
          onChange={handleChange}
          className={`form-input ${errors.timeline ? 'border-red-500' : ''}`}
        >
          <option value="">Select timeline</option>
          <option value="immediately">Immediately</option>
          <option value="within-30-days">Within 30 days</option>
          <option value="within-3-months">Within 3 months</option>
          <option value="within-6-months">Within 6 months</option>
          <option value="within-1-year">Within 1 year</option>
          <option value="flexible">Flexible timeline</option>
        </select>
        {errors.timeline && <p className="text-red-500 text-sm mt-1">{errors.timeline}</p>}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirstStep}
          className={`btn-secondary ${isFirstStep ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Previous
        </button>
        <button type="submit" className="btn-primary">
          Get My Recommendations
        </button>
      </div>
    </form>
  );
};

export default GoalsPreferences;
