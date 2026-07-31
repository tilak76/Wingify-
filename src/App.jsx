import React from 'react';
import StudioInfo from './components/StudioInfo';
import BookingForm from './components/BookingForm';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark font-sans selection:bg-brand-gold selection:text-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        <StudioInfo />
        <BookingForm />
      </div>
    </div>
  );
}

export default App;
