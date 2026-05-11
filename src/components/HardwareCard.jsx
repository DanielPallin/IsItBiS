import React from 'react';
import { Crown, Zap, Gift, Diamond, ChevronRight } from 'lucide-react';

// En mappning för färger, ikoner och specifika skuggor (Tailwind behöver hela klassnamnet)
const tierSettings = {
  BiS: {
    title: 'Unique',
    color: 'text-yellow-400',
    border: 'border-yellow-500/50',
    hoverShadow: 'hover:shadow-yellow-500/20',
    icon: <Crown className="w-5 h-5 text-yellow-400" />,
  },
  Legendary: {
    title: 'Legendary',
    color: 'text-orange-500',
    border: 'border-orange-500/30',
    hoverShadow: 'hover:shadow-orange-500/20',
    icon: <Zap className="w-5 h-5 text-orange-500" />,
  },
  Epic: {
    title: 'Epic',
    color: 'text-purple-500',
    border: 'border-purple-500/20',
    hoverShadow: 'hover:shadow-purple-500/20',
    icon: <Diamond className="w-5 h-5 text-purple-500" />,
  },
  Rare: {
    title: 'Rare',
    color: 'text-blue-500',
    border: 'border-blue-500/10',
    hoverShadow: 'hover:shadow-blue-500/20',
    icon: <Gift className="w-5 h-5 text-blue-500" />,
  },
  Uncommon: {
    title: 'Uncommon',
    color: 'text-green-500',
    border: 'border-green-500/10',
    hoverShadow: 'hover:shadow-green-500/20',
    icon: null,
  },
};

const HardwareCard = ({ item, tier, amazonLink }) => {
  const settings = tierSettings[tier] || tierSettings.Uncommon;
  const isBis = tier === 'BiS';

  return (
    <a 
      href={amazonLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`relative group block bg-gray-900 ${settings.border} border-2 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${settings.hoverShadow} ${isBis ? 'shadow-2xl shadow-yellow-500/10' : ''}`}
    >
      
      {/* Guldiga kungakronan Border typ (endast för BiS) */}
      {isBis && (
        <div className="absolute -top-2 -left-2 -right-2 -bottom-2 border-2 border-yellow-500/30 rounded-3xl -z-10 bg-yellow-500/5">
        </div>
      )}

      {/* Best in Slot text uppe till höger (Endast för Unique) */}
      {isBis && (
        <span className="absolute top-4 right-6 text-yellow-500/60 italic text-[10px] font-black uppercase tracking-[0.2em]">
          Best in Slot
        </span>
      )}

      {/* Rarity Tag och Ikon */}
      <div className="flex items-center gap-3 mb-4">
        {settings.icon}
        <span className={`text-sm font-bold uppercase tracking-widest ${settings.color}`}>
          {settings.title}
        </span>
      </div>

      {/* Komponentnamn och Beskrivning */}
      <h3 className={`text-2xl font-black text-white ${isBis ? 'text-yellow-400' : 'text-gray-100'} mb-2`}>
        {item.name}
      </h3>
      <p className="text-gray-400 text-sm mb-5 leading-relaxed">
        {item.desc}
      </p>

      {/* CTA-knapp för affiliatelänk */}
      <div className="flex items-center justify-end">
        <span className={`flex items-center gap-2 ${isBis ? 'bg-yellow-500 text-gray-950' : `border ${settings.border} ${settings.color}`} font-black text-sm uppercase px-5 py-2.5 rounded-xl transition-all`}>
          Visa på Amazon
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
    </a>
  );
};

export default HardwareCard;