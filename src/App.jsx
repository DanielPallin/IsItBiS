import React, { useState } from 'react';
import HeroSearch from './components/HeroSearch';
import ResultDashboard from './components/ResultDashboard';

function App() {
  const [gameData, setGameData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Vi kör på desktop som standard eftersom vi inte har någon meny för att byta
  const deviceType = 'desktop';

  const handleSearch = async (gameName) => {
    setLoading(true);
    setGameData(null); // Rensa gammal data direkt för bättre UX
    
    try {
      const res = await fetch(`/api/bis?game=${encodeURIComponent(gameName)}&device=${deviceType}`);
      const data = await res.json();
      
      if (data.error) {
        alert(data.error);
      } else {
        setGameData(data);
      }
    } catch (err) {
      console.error("Sökfel:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <HeroSearch onSearch={handleSearch} />
      
      <main className="max-w-5xl mx-auto px-6 pb-20">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-green-500/20 border-t-green-500 rounded-full animate-spin" />
            <p className="text-gray-500 font-medium">Ansluter till Frankfurt-noden...</p>
          </div>
        ) : gameData ? (
          <ResultDashboard data={gameData} />
        ) : (
          <div className="border-2 border-dashed border-gray-800 rounded-3xl p-20 text-center">
             <p className="text-gray-600">Ingen sökning aktiv. Hitta ett spel ovanför.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;