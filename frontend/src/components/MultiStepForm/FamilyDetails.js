import React, { useState } from 'react';

const FamilyDetails = ({ data, onNext, onPrevious, isFirstStep, isLastStep }) => {
  const [formData, setFormData] = useState({
    dependents: data.dependents || '',
    familySize: data.familySize || '',
  });

  const [errors, setErrors] = useState({});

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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.dependents) newErrors.dependents = 'Dependents information is required';
    if (!formData.familySize) newErrors.familySize = 'Family size is required';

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
          <label className="form-label">Do you have dependents? *</label>
          <select
            name="dependents"
            value={formData.dependents}
            onChange={handleChange}
            className={`form-input ${errors.dependents ? 'border-red-500' : ''}`}
          >
            <option value="">Select option</option>
            <option value="yes">Yes, I have dependents</option>
            <option value="no">No, I don't have dependents</option>
          </select>
          {errors.dependents && <p className="text-red-500 text-sm mt-1">{errors.dependents}</p>}
        </div>

        <div>
          <label className="form-label">Family Size *</label>
          <select
            name="familySize"
            value={formData.familySize}
            onChange={handleChange}
            className={`form-input ${errors.familySize ? 'border-red-500' : ''}`}
          >
            <option value="">Select family size</option>
            <option value="1">Just me</option>
            <option value="2">2 people</option>
            <option value="3">3 people</option>
            <option value="4">4 people</option>
            <option value="5">5 people</option>
            <option value="6+">6+ people</option>
          </select>
          {errors.familySize && <p className="text-red-500 text-sm mt-1">{errors.familySize}</p>}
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

export default FamilyDetails;