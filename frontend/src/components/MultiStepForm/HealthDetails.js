import React, { useState } from 'react';

const HealthDetails = ({ data, onNext, onPrevious, isFirstStep, isLastStep }) => {
  const [formData, setFormData] = useState({
    smokingStatus: data.smokingStatus || '',
    medicalConditions: data.medicalConditions || [],
    exerciseFrequency: data.exerciseFrequency || '',
  });

  const [errors, setErrors] = useState({});

  const medicalConditionsOptions = [
    'Diabetes', 'High Blood Pressure', 'Heart Disease', 'None'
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
    
    if (!formData.smokingStatus) newErrors.smokingStatus = 'Smoking status is required';
    if (!formData.exerciseFrequency) newErrors.exerciseFrequency = 'Exercise frequency is required';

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
      <div>
        <label className="form-label">Smoking Status *</label>
        <select
          name="smokingStatus"
          value={formData.smokingStatus}
          onChange={handleChange}
          className={`form-input ${errors.smokingStatus ? 'border-red-500' : ''}`}
        >
          <option value="">Select smoking status</option>
          <option value="never">Never smoked</option>
          <option value="former">Former smoker</option>
          <option value="current">Current smoker</option>
        </select>
        {errors.smokingStatus && <p className="text-red-500 text-sm mt-1">{errors.smokingStatus}</p>}
      </div>

      <div>
        <label className="form-label">Medical Conditions (Select all that apply)</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
          {medicalConditionsOptions.map(condition => (
            <label key={condition} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.medicalConditions.includes(condition)}
                onChange={() => handleCheckboxChange('medicalConditions', condition)}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">{condition}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label">Exercise Frequency *</label>
        <select
          name="exerciseFrequency"
          value={formData.exerciseFrequency}
          onChange={handleChange}
          className={`form-input ${errors.exerciseFrequency ? 'border-red-500' : ''}`}
        >
          <option value="">Select exercise frequency</option>
          <option value="none">No regular exercise</option>
          <option value="light">Light exercise (1-2 times/week)</option>
          <option value="moderate">Moderate exercise (3-4 times/week)</option>
          <option value="intense">Intense exercise (5+ times/week)</option>
        </select>
        {errors.exerciseFrequency && <p className="text-red-500 text-sm mt-1">{errors.exerciseFrequency}</p>}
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

export default HealthDetails;
