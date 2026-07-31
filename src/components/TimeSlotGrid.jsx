import React from 'react';

export default function TimeSlotGrid({ slots, selectedSlot, onSelect, error }) {
  return (
    <div className="mb-6">
      <label className="block text-xs font-bold text-gray-800 mb-2 uppercase">
        Start Time <span className="text-brand-gold">*</span>
      </label>
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        {slots.map((slot) => {
          const isSelected = selectedSlot === slot.time;
          
          let buttonClasses = "py-3 px-2 text-sm text-center font-medium rounded transition-colors duration-200 border ";
          
          if (!slot.isAvailable) {
            buttonClasses += "text-gray-400 border-gray-200 line-through cursor-not-allowed";
          } else if (isSelected) {
            buttonClasses += "bg-brand-gold text-white border-brand-gold";
          } else {
            buttonClasses += "text-gray-800 border-gray-200 bg-transparent hover:border-gray-300";
          }
          
          return (
            <button
              key={slot.time}
              type="button"
              disabled={!slot.isAvailable}
              onClick={() => onSelect(slot.time)}
              className={buttonClasses}
            >
              {slot.time}
            </button>
          );
        })}
      </div>
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </div>
  );
}
