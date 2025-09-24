import React, { useState } from 'react';
import PersonalDetails from './PersonalDetails';
import HealthDetails from './HealthDetails';
import FinancialDetails from './FinancialDetails';
import FamilyDetails from './FamilyDetails';
import GoalsPreferences from './GoalsPreferences';
import ProgressBar from '../Common/ProgressBar';

const MultiStepForm = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const totalSteps = 5;

  const steps = [
    { id: 1, title: 'Personal Details', component: PersonalDetails },
    { id: 2, title: 'Health Information', component: HealthDetails },
    { id: 3, title: 'Financial Details', component: FinancialDetails },
    { id: 4, title: 'Family Information', component: FamilyDetails },
    { id: 5, title: 'Goals & Preferences', component: GoalsPreferences },
  ];

  const handleNext = (stepData) => {
    const newFormData = { ...formData, ...stepData };
    setFormData(newFormData);
    
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      onSubmit(newFormData);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      </div>

      {/* Form Container */}
      <div className="card-elevated p-8">
        {/* Step Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-display font-bold text-secondary-800 mb-2">
            {steps[currentStep - 1].title}
          </h2>
          <p className="text-secondary-600">
            Step {currentStep} of {totalSteps}
          </p>
        </div>

        {/* Step Content */}
        <div className="animate-slide-up">
          <CurrentStepComponent
            data={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isFirstStep={currentStep === 1}
            isLastStep={currentStep === totalSteps}
          />
        </div>
      </div>
    </div>
  );
};

export default MultiStepForm;
