import React, { useState } from 'react';
import { Search, Monitor, Laptop } from 'lucide-react';

const HeroSearch = ({ onSearch, isLoading }) => {
  const [game, setGame] = useState('');
  const [deviceType, setDeviceType] = useState('desktop');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (game.trim()) {
      onSearch(game, deviceType);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl max-w-2xl mx-auto mt-10 relative overflow-hidden">
      {/* Dekorativ bakgrundseffekt */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>

      <h2 className="text-3xl font-black text-center text-white mb-2">
        Har du vad som krävs? <span className="text-green-500">BiS?</span>
      </h2>
      <p className="text-gray-400 text-center mb-8">
        Sök på ett spel och se vilken hårdvara som krävs.
      </p>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* Toggle för Stationär / Laptop */}
        <div className="flex justify-center bg-gray-950 p-1 rounded-xl w-full max-w-sm mx-auto border border-gray-800">
          <button
            type="button"
            className={`flex items-center justify-center gap-2 flex-1 py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
              deviceType === 'desktop' 
                ? 'bg-gray-800 text-green-400 shadow-md' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
            onClick={() => setDeviceType('desktop')}
          >
            <Monitor className="w-4 h-4" />
            Stationär
          </button>
          <button
            type="button"
            className={`flex items-center justify-center gap-2 flex-1 py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
              deviceType === 'laptop' 
                ? 'bg-gray-800 text-green-400 shadow-md' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
            onClick={() => setDeviceType('laptop')}
          >
            <Laptop className="w-4 h-4" />
            Laptop
          </button>
        </div>

        {/* Sökruta + Knapp */}
        <div className="relative flex items-center">
          <div className="absolute left-4 text-gray-500">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="T.ex. Cyberpunk 2077..."
            value={game}
            onChange={(e) => setGame(e.target.value)}
            className="w-full pl-12 pr-32 py-4 bg-gray-800 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-lg placeholder-gray-500"
          />
          <button 
            type="submit" 
            disabled={isLoading || !game.trim()}
            className="absolute right-2 bg-green-500 hover:bg-green-400 text-gray-950 font-black px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide text-sm"
          >
            {isLoading ? 'Söker...' : 'Visa Komponenter'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroSearch;