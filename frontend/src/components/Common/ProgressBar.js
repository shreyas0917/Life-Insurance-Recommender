import React from 'react';

const ProgressBar = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index + 1}
            className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
              index + 1 <= currentStep
                ? 'bg-primary-600 border-primary-600 text-white'
                : 'bg-white border-secondary-300 text-secondary-400'
            }`}
          >
            <span className="text-sm font-semibold">{index + 1}</span>
          </div>
        ))}
      </div>
      
      <div className="w-full bg-secondary-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between text-sm text-secondary-500 mt-2">
        <span>Start</span>
        <span>{Math.round(progress)}% Complete</span>
        <span>Finish</span>
      </div>
    </div>
  );
};

export default ProgressBar;
