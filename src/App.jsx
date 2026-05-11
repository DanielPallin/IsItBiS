import React, { useState } from 'react';
import HeroSearch from './components/HeroSearch';
import ResultDashboard from './components/ResultDashboard';
import { mockData } from './data/mockData';

function App() {
  const [gameData, setGameData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (gameName, deviceType) => {
    setLoading(true);
    
    // Simulerar ett API-anrop med en kort laddningstid för rätt känsla
    setTimeout(() => {
      setGameData({
        ...mockData,
        gameName: gameName,
        deviceType: deviceType,
      });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans pb-20">
      <header className="p-6 text-center border-b border-gray-800">
        <h1 className="text-4xl font-black tracking-tight text-green-500">BiS<span className="text-white">Check</span></h1>
      </header>

      <main className="max-w-7xl mx-auto px-4">
        <HeroSearch onSearch={handleSearch} isLoading={loading} />
        
        {gameData && <ResultDashboard data={gameData} />}
      </main>
    </div>
  );
}

export default App;