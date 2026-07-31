import React from 'react';

const CheckIcon = () => (
  <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

export default function GearToggle({ options, selectedGear, onChange }) {
  const toggleGear = (option) => {
    if (selectedGear.includes(option)) {
      onChange(selectedGear.filter(item => item !== option));
    } else {
      onChange([...selectedGear, option]);
    }
  };

  return (
    <div className="mb-6">
      <label className="block text-xs font-bold text-gray-800 mb-2 uppercase">
        Gear Needed (Optional)
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map(option => {
          const isSelected = selectedGear.includes(option);
          
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggleGear(option)}
              className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 border ${
                isSelected 
                  ? 'bg-brand-green text-white border-brand-green' 
                  : 'bg-transparent text-gray-800 border-gray-200 hover:border-gray-300'
              }`}
            >
              {isSelected && <CheckIcon />}
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
