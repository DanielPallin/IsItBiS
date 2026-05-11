import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2 } from 'lucide-react';

const HeroSearch = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.length >= 2) {
        setIsSearching(true);
        try {
          // Nu anropar vi din EGEN backend!
          const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
          const data = await res.json();
          setSuggestions(data);
          setShowDropdown(true);
        } catch (err) {
          console.error("Fel vid hämtning av förslag");
        } finally {
          setIsSearching(false);
        }
      } else {
        setSuggestions([]);
        setShowDropdown(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleSelect = (gameName) => {
    setQuery(gameName);
    setShowDropdown(false);
    onSearch(gameName, 'desktop'); // Vi skickar med default device här
  };

  return (
    <div className="max-w-2xl mx-auto pt-20 pb-10" ref={dropdownRef}>
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-white mb-4">
          Hitta rätt hårdvara för <span className="text-green-500">ditt spel.</span>
        </h2>
        <p className="text-gray-400">Börja skriva för att se optimerade förslag.</p>
      </div>

      <div className="relative">
        <div className="relative flex items-center">
          <div className="absolute left-5 text-gray-500">
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          </div>
          <input
            type="text"
            placeholder="Sök efter ett spel..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setShowDropdown(true)}
            className="w-full pl-14 pr-6 py-5 bg-gray-900 border-2 border-gray-800 text-white rounded-2xl focus:outline-none focus:border-green-500 transition-all text-xl shadow-2xl"
          />
        </div>

        {/* Dropdown-menyn */}
        {showDropdown && suggestions.length > 0 && (
          <div className="absolute w-full mt-3 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl z-50 overflow-hidden ring-1 ring-black/50">
            {suggestions.map((game) => (
              <button
                key={game.id}
                onClick={() => handleSelect(game.name)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-800 text-left transition-colors border-b border-gray-800/50 last:border-0"
              >
                {game.image ? (
                  <img src={game.image} className="w-14 h-10 object-cover rounded-lg bg-gray-800" alt="" />
                ) : (
                  <div className="w-14 h-10 bg-gray-800 rounded-lg" />
                )}
                <div>
                  <div className="text-white font-bold">{game.name}</div>
                  <div className="text-gray-500 text-sm">{game.released}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSearch;