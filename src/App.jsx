import React, { useState } from 'react';
import HeroSearch from './components/HeroSearch';
import ResultDashboard from './components/ResultDashboard';
// Om du har lagt mockData i en annan fil, behåll den importen vid behov, 
// men nu hämtar vi ju data från din backend!

function App() {
  const [gameData, setGameData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (gameName, deviceType) => {
    setLoading(true);
    
    try {
      const response = await fetch(`/api/bis?game=${encodeURIComponent(gameName)}&device=${deviceType}`);
      
      if (!response.ok) {
        throw new Error("Något gick fel med servern");
      }

      const data = await response.json();
      setGameData(data);
    } catch (error) {
      console.error("Fel vid sökning:", error);
      alert("Kunde inte hämta data. Försök igen!");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Lade till flex och flex-col här för att tvinga ner footern
    <div className="min-h-screen flex flex-col bg-gray-950 text-gray-100 font-sans">
      <header className="p-6 text-center border-b border-gray-800">
        <h1 className="text-4xl font-black tracking-tight text-green-500">BiS<span className="text-white">Check</span></h1>
      </header>

      {/* flex-grow gör att main-innehållet tar upp all plats i mitten */}
      <main className="max-w-7xl mx-auto px-4 w-full flex-grow pb-20">
        <HeroSearch onSearch={handleSearch} isLoading={loading} />
        
        {gameData && <ResultDashboard data={gameData} />}
      </main>

      {/* RAWG TERMS OF USE */}
      <footer className="text-center py-6 border-t border-gray-900 bg-gray-950 text-gray-500 text-xs">
        <p>
          Speldata tillhandahålls av{' '}
          <a 
            href="https://rawg.io" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-green-500 hover:text-green-400 font-bold transition-colors"
          >
            RAWG Video Games Database API
          </a>.
        </p>
      </footer>
    </div>
  );
}

export default App;