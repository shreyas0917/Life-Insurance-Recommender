import React, { useState } from 'react';

const FinancialDetails = ({ data, onNext, onPrevious, isFirstStep, isLastStep }) => {
  const [formData, setFormData] = useState({
    monthlyExpenses: data.monthlyExpenses || '',
    savings: data.savings || '',
    existingInsurance: data.existingInsurance || '',
    financialGoals: data.financialGoals || [],
  });

  const [errors, setErrors] = useState({});

  const financialGoalsOptions = [
    'Children\'s Education', 'Home Purchase', 'Retirement Planning', 'Emergency Fund'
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
    
    if (!formData.monthlyExpenses) newErrors.monthlyExpenses = 'Monthly expenses is required';
    if (!formData.savings) newErrors.savings = 'Savings amount is required';
    if (!formData.existingInsurance) newErrors.existingInsurance = 'Existing insurance information is required';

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
          <label className="form-label">Monthly Expenses *</label>
          <select
            name="monthlyExpenses"
            value={formData.monthlyExpenses}
            onChange={handleChange}
            className={`form-input ${errors.monthlyExpenses ? 'border-red-500' : ''}`}
          >
            <option value="">Select monthly expenses range</option>
            <option value="under-15k">Under ₹15,000</option>
            <option value="15k-25k">₹15,000 - ₹25,000</option>
            <option value="25k-40k">₹25,000 - ₹40,000</option>
            <option value="40k-60k">₹40,000 - ₹60,000</option>
            <option value="60k-100k">₹60,000 - ₹1,00,000</option>
            <option value="over-100k">Over ₹1,00,000</option>
          </select>
          {errors.monthlyExpenses && <p className="text-red-500 text-sm mt-1">{errors.monthlyExpenses}</p>}
        </div>

        <div>
          <label className="form-label">Total Savings *</label>
          <select
            name="savings"
            value={formData.savings}
            onChange={handleChange}
            className={`form-input ${errors.savings ? 'border-red-500' : ''}`}
          >
            <option value="">Select savings amount</option>
            <option value="under-1lakh">Under ₹1 Lakh</option>
            <option value="1lakh-3lakh">₹1 Lakh - ₹3 Lakhs</option>
            <option value="3lakh-5lakh">₹3 Lakhs - ₹5 Lakhs</option>
            <option value="5lakh-10lakh">₹5 Lakhs - ₹10 Lakhs</option>
            <option value="10lakh-20lakh">₹10 Lakhs - ₹20 Lakhs</option>
            <option value="over-20lakh">Over ₹20 Lakhs</option>
          </select>
          {errors.savings && <p className="text-red-500 text-sm mt-1">{errors.savings}</p>}
        </div>

        <div>
          <label className="form-label">Existing Life Insurance *</label>
          <select
            name="existingInsurance"
            value={formData.existingInsurance}
            onChange={handleChange}
            className={`form-input ${errors.existingInsurance ? 'border-red-500' : ''}`}
          >
            <option value="">Select existing insurance</option>
            <option value="none">No existing life insurance</option>
            <option value="employer">Employer-provided only</option>
            <option value="personal">Personal policy (LIC, HDFC Life, etc.)</option>
            <option value="both">Both employer and personal</option>
          </select>
          {errors.existingInsurance && <p className="text-red-500 text-sm mt-1">{errors.existingInsurance}</p>}
        </div>
      </div>

      <div>
        <label className="form-label">Financial Goals (Select all that apply)</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
          {financialGoalsOptions.map(goal => (
            <label key={goal} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.financialGoals.includes(goal)}
                onChange={() => handleCheckboxChange('financialGoals', goal)}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">{goal}</span>
            </label>
          ))}
        </div>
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
          Next Step
        </button>
      </div>
    </form>
  );
};

export default FinancialDetails;
