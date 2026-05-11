import React from 'react';
import { MemoryStick } from 'lucide-react';

const RamBanner = ({ text }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 flex items-center gap-4 mb-8">
      <div className="bg-green-500/10 p-3 rounded-lg">
        <MemoryStick className="text-green-400 w-8 h-8" />
      </div>
      <div>
        <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">RAM-Minne</h3>
        <p className="text-gray-100 text-lg">{text}</p>
      </div>
    </div>
  );
};

export default RamBanner;