import React, { useState } from 'react';
import TimeSlotGrid from './TimeSlotGrid';
import GearToggle from './GearToggle';

const TIME_SLOTS = [
  { time: '09:00', isAvailable: true },
  { time: '10:30', isAvailable: false },
  { time: '13:30', isAvailable: true },
  { time: '15:00', isAvailable: true },
  { time: '18:30', isAvailable: false },
  { time: '19:30', isAvailable: true }
];

const GEAR_OPTIONS = ['Vocal booth', 'DI boxes', 'Tube preamp', 'Extra monitors'];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    email: '',
    sessionDate: '',
    startTime: '13:30', // Pre-selected in screenshot
    gear: ['Vocal booth', 'Tube preamp'], // Pre-selected in screenshot
    sessionType: 'Tracking' // Pre-selected in screenshot
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email format';
    }

    if (!formData.sessionDate) {
      newErrors.sessionDate = 'Session date is required';
    }

    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }

    if (!formData.sessionType) {
      newErrors.sessionType = 'Session type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Success! Your slot is being held.');
    }
  };

  return (
    <div className="bg-brand-light min-h-screen p-8 md:p-16 lg:p-24 relative rounded-t-3xl lg:rounded-none mt-[-2rem] lg:mt-0 z-10">
      
      {/* Badge */}
      <div className="absolute top-8 right-0 bg-brand-green text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 pl-4 flex items-center shadow-sm">
        <div className="absolute -left-2 top-0 bottom-0 w-0 h-0 border-y-[12px] border-y-transparent border-r-[8px] border-r-brand-green"></div>
        Post Booked
      </div>

      <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full pt-4">
        <h2 className="font-serif text-3xl md:text-4xl mb-2 text-gray-900">Reserve a Session</h2>
        <h4 className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-10">Room B — Analog Desk</h4>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-gray-800 mb-2 uppercase">
              Email <span className="text-brand-gold">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              placeholder="you@label.com"
              className={`w-full bg-transparent border ${errors.email ? 'border-red-500' : 'border-gray-200 hover:border-gray-300 focus:border-gray-400'} rounded p-3 text-sm outline-none transition-colors duration-200 placeholder-gray-400`}
            />
            {errors.email ? (
              <p className="text-red-500 text-xs mt-2">{errors.email}</p>
            ) : (
              <p className="text-gray-400 text-xs mt-2">Enter a valid email to hold your slot</p>
            )}
          </div>

          {/* Session Date */}
          <div className="mb-8">
            <label className="block text-xs font-bold text-gray-800 mb-2 uppercase">
              Session Date <span className="text-brand-gold">*</span>
            </label>
            <input
              type="text"
              value={formData.sessionDate}
              onChange={(e) => {
                setFormData({ ...formData, sessionDate: e.target.value });
                if (errors.sessionDate) setErrors({ ...errors, sessionDate: '' });
              }}
              placeholder="e.g. Fri, 14 Aug"
              className={`w-full bg-transparent border ${errors.sessionDate ? 'border-red-500' : 'border-gray-200 hover:border-gray-300 focus:border-gray-400'} rounded p-3 text-sm outline-none transition-colors duration-200 placeholder-gray-400`}
            />
            {errors.sessionDate && <p className="text-red-500 text-xs mt-2">{errors.sessionDate}</p>}
          </div>

          {/* Start Time */}
          <TimeSlotGrid
            slots={TIME_SLOTS}
            selectedSlot={formData.startTime}
            onSelect={(time) => {
              setFormData({ ...formData, startTime: time });
              if (errors.startTime) setErrors({ ...errors, startTime: '' });
            }}
            error={errors.startTime}
          />

          {/* Gear Needed */}
          <GearToggle
            options={GEAR_OPTIONS}
            selectedGear={formData.gear}
            onChange={(newGear) => setFormData({ ...formData, gear: newGear })}
          />

          {/* Session Type */}
          <div className="mb-10">
            <label className="block text-xs font-bold text-gray-800 mb-3 uppercase">
              Session Type
            </label>
            <div className="flex gap-6">
              {['Tracking', 'Mix only'].map((type) => (
                <label key={type} className="flex items-center cursor-pointer group">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center mr-2 ${
                    formData.sessionType === type 
                      ? 'border-brand-gold' 
                      : 'border-gray-300 group-hover:border-gray-400'
                  }`}>
                    {formData.sessionType === type && (
                      <div className="w-2 h-2 rounded-full bg-brand-gold"></div>
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-800">{type}</span>
                </label>
              ))}
            </div>
            {errors.sessionType && <p className="text-red-500 text-xs mt-2">{errors.sessionType}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-brand-green hover:bg-brand-green-light transition-colors duration-200 text-white font-bold text-sm uppercase py-4 rounded font-sans tracking-wide"
          >
            Hold this slot
          </button>
          
          <p className="text-center text-gray-400 text-xs mt-4 font-medium">
            No charge until the engineer confirms
          </p>
        </form>
      </div>
    </div>
  );
}
