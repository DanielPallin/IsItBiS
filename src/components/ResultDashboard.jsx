import React from 'react';
import HardwareCard from './HardwareCard';
import RamBanner from './RamBanner';

const ResultDashboard = ({ data }) => {
  // En hjälpfunktion för att få rätt Tier-namn baserat på index (0-4)
  const getTierName = (index) => {
    const tiers = ['BiS', 'Legendary', 'Epic', 'Rare', 'Uncommon'];
    return tiers[index];
  };

  return (
    <div className="mt-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header med info */}
      <div className="text-center">
        <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
          Optimering för {data.gameName}
        </h2>
        <p className="text-gray-400 font-medium">
          Rekommenderad setup för <span className="text-green-400">{data.deviceType === 'laptop' ? 'Gaming Laptop' : 'Stationär Dator'}</span>
        </p>
      </div>

      {/* RAM Sektion */}
      <RamBanner text={data.ramRecommendation} />

      {/* GPU Sektion */}
      <section>
        <div className="flex items-center gap-4 mb-6">
          <h3 className="text-2xl font-bold text-white uppercase tracking-wider">Grafikkort (GPU)</h3>
          <div className="h-px flex-1 bg-gray-800"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* NVIDIA Kolumn */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-green-500 uppercase tracking-widest ml-1">NVIDIA GeForce</h4>
            <div className="space-y-4">
              {data.gpus.nvidia.map((item, index) => (
                <HardwareCard 
                  key={index}
                  item={item}
                  tier={getTierName(index)}
                  amazonLink={`https://www.amazon.se/s?k=nvidia+${item.name}`}
                />
              ))}
            </div>
          </div>

          {/* AMD Kolumn */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-red-500 uppercase tracking-widest ml-1">AMD Radeon</h4>
            <div className="space-y-4">
              {data.gpus.amd.map((item, index) => (
                <HardwareCard 
                  key={index}
                  item={item}
                  tier={getTierName(index)}
                  amazonLink={`https://www.amazon.se/s?k=amd+${item.name}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CPU Sektion */}
      <section className="pb-20">
        <div className="flex items-center gap-4 mb-6">
          <h3 className="text-2xl font-bold text-white uppercase tracking-wider">Processor (CPU)</h3>
          <div className="h-px flex-1 bg-gray-800"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Intel Kolumn */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-blue-500 uppercase tracking-widest ml-1">Intel Core</h4>
            <div className="space-y-4">
              {data.cpus.intel.map((item, index) => (
                <HardwareCard 
                  key={index}
                  item={item}
                  tier={getTierName(index)}
                  amazonLink={`https://www.amazon.se/s?k=intel+${item.name}`}
                />
              ))}
            </div>
          </div>

          {/* AMD Kolumn */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-red-500 uppercase tracking-widest ml-1">AMD Ryzen</h4>
            <div className="space-y-4">
              {data.cpus.amd.map((item, index) => (
                <HardwareCard 
                  key={index}
                  item={item}
                  tier={getTierName(index)}
                  amazonLink={`https://www.amazon.se/s?k=amd+ryzen+${item.name}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResultDashboard;