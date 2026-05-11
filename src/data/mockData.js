export const mockData = {
  gameName: "Cyberpunk 2077",
  ramRecommendation: "16GB RAM kommer fungera, men kör på 32GB ifall du vill vara säker på ett bra flow i Night City.",
  gpus: {
    nvidia: [
      { name: "RTX 4090", tier: "BiS", desc: "Max settings, 4K, Path Tracing" },
      { name: "RTX 4080 Super", tier: "Utmärkt", desc: "Fantastiskt flow i 1440p/4K" },
      { name: "RTX 4070 Ti", tier: "Bra", desc: "Stabil upplevelse på High" },
      { name: "RTX 4060", tier: "Godkänd", desc: "Medium/High i 1080p" },
      { name: "RTX 3060", tier: "Minimum", desc: "Klarar spelet på Low/Medium" }
    ],
    amd: [
      { name: "RX 7900 XTX", tier: "BiS", desc: "Max settings, 4K" },
      { name: "RX 7900 XT", tier: "Utmärkt", desc: "Otrolig prestanda i 1440p" },
      { name: "RX 7800 XT", tier: "Bra", desc: "Mycket stabil på High" },
      { name: "RX 7600", tier: "Godkänd", desc: "Bra flow i 1080p" },
      { name: "RX 6600", tier: "Minimum", desc: "Klarar spelet på Low" }
    ]
  },
  cpus: {
    intel: [
      { name: "Core i9-14900K", tier: "BiS", desc: "Inga flaskhalsar överhuvudtaget" },
      { name: "Core i7-13700K", tier: "Utmärkt", desc: "Perfekt för high-end gaming" },
      { name: "Core i5-13600K", tier: "Bra", desc: "Den mest prisvärda processorn" },
      { name: "Core i5-12400F", tier: "Godkänd", desc: "Klarar av moderna spel väl" },
      { name: "Core i3-12100F", tier: "Minimum", desc: "Fungerar, men kan begränsa FPS" }
    ],
    amd: [
      { name: "Ryzen 7 7800X3D", tier: "BiS", desc: "Världens bästa gaming-CPU just nu" },
      { name: "Ryzen 9 7900X", tier: "Utmärkt", desc: "Grym för både spel och streaming" },
      { name: "Ryzen 5 7600X", tier: "Bra", desc: "Mycket prestanda för pengarna" },
      { name: "Ryzen 5 5600X", tier: "Godkänd", desc: "En stabil klassiker" },
      { name: "Ryzen 5 3600", tier: "Minimum", desc: "Börjar bli till åren, men fungerar" }
    ]
  }
};