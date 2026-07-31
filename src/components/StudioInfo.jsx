import React from 'react';

const features = [
  {
    num: '01',
    title: 'Live availability grid',
    desc: 'Taken slots are struck through, not hidden — you always see the full day.'
  },
  {
    num: '02',
    title: 'Gear as add-ons, not forms',
    desc: 'Toggle exactly what the session needs from the floor inventory.'
  },
  {
    num: '03',
    title: 'Confirmed in one pass',
    desc: 'No follow-up email required — you leave with a session code.'
  }
];

export default function StudioInfo() {
  return (
    <div className="bg-brand-dark text-white p-8 md:p-16 lg:p-24 flex flex-col justify-center h-full">
      <div className="max-w-md mx-auto lg:mx-0 w-full">
        <h4 className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-6">Reel & Room Studio</h4>
        
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          Book the room.<br/>
          Bring the <span className="text-brand-gold">take</span> that<br/>
          matters.
        </h1>
        
        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 pr-4">
          Three live rooms, analog-warmed signal chains, and an engineer on every booking.<br className="hidden md:block"/>
          Reserve a session below — availability updates in real time.
        </p>
        
        <hr className="border-brand-border mb-10" />
        
        <div className="space-y-8">
          {features.map((feature) => (
            <div key={feature.num} className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-brand-green-light flex items-center justify-center">
                  <span className="text-brand-gold font-medium text-sm">{feature.num}</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
