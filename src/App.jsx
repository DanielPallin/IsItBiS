import React, { useState } from 'react';
import HeroSearch from './components/HeroSearch';
import ResultDashboard from './components/ResultDashboard';
import { Monitor, Laptop } from 'lucide-react'; // Snygga ikoner för knapparna

function App() {
  const [gameData, setGameData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deviceType, setDeviceType] = useState('desktop');

  // Vi skickar med valt device så att vi kan tvinga sökningen att använda 
  // det nya valet direkt när man klickar på knapparna
  const handleSearch = async (gameName, selectedDevice = deviceType) => {
    if (!gameName) return;
    
    setLoading(true);
    // Vi rensar inte datan när vi byter device för att undvika att skärmen "hoppar" till tomt
    
    try {
      const res = await fetch(`/api/bis?game=${encodeURIComponent(gameName)}&device=${selectedDevice}`);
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

  // Funktion när man klickar på Stationär/Laptop-knapparna
  const handleDeviceChange = (newDevice) => {
    setDeviceType(newDevice);
    // Om vi redan har ett spel framme, sök om direkt med det nya valet!
    if (gameData && gameData.gameName) {
      handleSearch(gameData.gameName, newDevice);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <HeroSearch onSearch={(gameName) => handleSearch(gameName, deviceType)} />
      
      <main className="max-w-5xl mx-auto px-6 pb-20">
        
        {/* FILTRERINGS-KNAPPARNA (Syns alltid) */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-900/50 p-1.5 rounded-2xl flex gap-2 border border-gray-800 backdrop-blur-md">
            <button
              onClick={() => handleDeviceChange('desktop')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                deviceType === 'desktop'
                  ? 'bg-green-500 text-gray-950 shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Monitor className="w-5 h-5" />
              <span>Stationär (Desktop)</span>
            </button>

            <button
              onClick={() => handleDeviceChange('laptop')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                deviceType === 'laptop'
                  ? 'bg-green-500 text-gray-950 shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Laptop className="w-5 h-5" />
              <span>Bärbar (Laptop)</span>
            </button>
          </div>
        </div>

        {/* LADDNING ELLER RESULTAT */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-green-500/20 border-t-green-500 rounded-full animate-spin" />
            <p className="text-gray-500 font-medium">Hämtar komponenter...</p>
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