import React from 'react';
import { MemoryStick } from 'lucide-react';

const RamBanner = ({ ramData }) => {
  if (!ramData) return null;

  // Vi bygger en array av våra 5 nivåer för att enkelt loopa ut dem
  const tiers = [
    { id: 'min', label: 'Minimum', value: ramData.minimum, color: 'text-gray-500', bg: 'bg-gray-950/50', border: 'border-gray-800' },
    { id: 'unc', label: 'Uncommon', value: ramData.uncommon, color: 'text-blue-400', bg: 'bg-gray-900/40', border: 'border-gray-800' },
    { id: 'rec', label: 'Rekommenderat', value: ramData.recommended, color: 'text-green-500', bg: 'bg-gray-900', border: 'border-green-500/30', isFocus: true },
    { id: 'ult', label: 'Ultra', value: ramData.ultra, color: 'text-yellow-500', bg: 'bg-gray-900/60', border: 'border-gray-800' },
    { id: 'bis', label: 'BiS (Max)', value: ramData.bis, color: 'text-purple-400', bg: 'bg-gradient-to-br from-gray-900 to-gray-950', border: 'border-gray-700' }
  ];

  return (
    <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 flex flex-col xl:flex-row items-center gap-6 mb-8 backdrop-blur-sm">
      
      {/* Vänster sida: Ikon och Info */}
      <div className="flex items-center gap-4 w-full xl:w-auto border-b xl:border-b-0 xl:border-r border-gray-800 pb-4 xl:pb-0 xl:pr-6 shrink-0">
        <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20">
          <MemoryStick className="text-green-500 w-8 h-8" />
        </div>
        <div>
          <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">
            Systemminne (RAM)
          </h3>
          <p className="text-gray-500 text-sm">
            Kapacitet för vald titel
          </p>
        </div>
      </div>

      {/* Höger sida: De 5 modulerna */}
      <div className="flex-grow grid grid-cols-2 md:grid-cols-5 gap-3 w-full">
        {tiers.map((tier) => (
          <div 
            key={tier.id} 
            className={`px-4 py-3 rounded-xl flex flex-col items-center justify-center relative overflow-hidden ${tier.bg} border ${tier.border} ${tier.isFocus ? 'shadow-[0_0_15px_rgba(34,197,94,0.1)]' : ''}`}
          >
            {tier.isFocus && <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>}
            <span className={`text-[10px] md:text-xs uppercase font-bold mb-1 text-center ${tier.color}`}>
              {tier.label}
            </span>
            <span className={`text-xl md:text-2xl font-black ${tier.isFocus ? 'text-white' : 'text-gray-300'}`}>
              {tier.value} GB
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default RamBanner;