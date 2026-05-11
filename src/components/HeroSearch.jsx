import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, Send } from 'lucide-react';

const HeroSearch = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Stäng dropdown vid klick utanför
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Livefeed-logik (Autocomplete)
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.length >= 2) {
        setIsSearching(true);
        try {
          const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
          const data = await res.json();
          setSuggestions(data);
          setShowDropdown(true);
        } catch (err) {
          console.error("Livefeed error:", err);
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

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (query.trim()) {
      setShowDropdown(false);
      onSearch(query);
    }
  };

  const handleSelect = (gameName) => {
    setQuery(gameName);
    setShowDropdown(false);
    onSearch(gameName);
  };

  return (
    <div className="max-w-2xl mx-auto pt-20 pb-10 px-4" ref={dropdownRef}>
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          Hitta din <span className="text-green-500 underline decoration-green-500/30">BiS</span> hårdvara.
        </h2>
        <p className="text-gray-400 text-lg font-medium">Sök spel för att se optimerade 2026-rekommendationer.</p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center">
          <div className="absolute left-5 text-gray-500 group-focus-within:text-green-500 transition-colors">
            {isSearching ? <Loader2 className="w-6 h-6 animate-spin" /> : <Search className="w-6 h-6" />}
          </div>
          
          <input
            type="text"
            placeholder="Vilket spel vill du optimera för?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setShowDropdown(true)}
            className="w-full pl-14 pr-32 py-5 bg-gray-900/80 backdrop-blur-xl border-2 border-gray-800 text-white rounded-2xl focus:outline-none focus:border-green-500 transition-all text-xl shadow-2xl placeholder:text-gray-600"
          />

          {/* HÄR ÄR DIN SÖKKNAPP */}
          <button
            type="submit"
            className="absolute right-3 px-6 py-3 bg-green-500 hover:bg-green-400 text-gray-950 font-bold rounded-xl transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-green-500/20"
          >
            <span>Sök</span>
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Dropdown för livefeed */}
        {showDropdown && suggestions.length > 0 && (
          <div className="absolute w-full mt-3 bg-gray-900 border border-gray-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 overflow-hidden ring-1 ring-white/5">
            {suggestions.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => handleSelect(game.name)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-800/50 text-left transition-colors border-b border-gray-800/50 last:border-0"
              >
                {game.image ? (
                  <img src={game.image} className="w-14 h-10 object-cover rounded-lg bg-gray-800 shadow-inner" alt="" />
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
      </form>
    </div>
  );
};

export default HeroSearch;