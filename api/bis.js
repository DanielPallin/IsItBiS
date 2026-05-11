export default async function handler(req, res) {
  const { game, device } = req.query;

  if (!game) {
    return res.status(400).json({ error: "Du måste söka på ett spel." });
  }

  try {
    const rawgUrl = `https://api.rawg.io/api/games?search=${encodeURIComponent(game)}&key=${process.env.RAWG_API_KEY}&page_size=1`;
    const apiResponse = await fetch(rawgUrl);
    const apiData = await apiResponse.json();

    if (!apiData.results || apiData.results.length === 0) {
      return res.status(404).json({ error: "Hittade inte spelet." });
    }

    const foundGame = apiData.results[0];
    const pcPlatform = foundGame.platforms?.find(p => p.platform.name === "PC");

    // --- TVÄTTMASKINEN (REGEX) ---
    let rawRequirements = pcPlatform?.requirements_en?.minimum || "Information om systemkrav saknas för detta spel.";

    // 1. Ta bort HTML-taggar (som <br>, <strong> etc)
    let cleanReq = rawRequirements.replace(/<[^>]*>/g, ' ');

    // 2. Ta bort orden "Minimum:", "OS:", "Processor:", "Graphics:", "Memory:" 
    // för att göra texten mer lättläst i din banner.
    cleanReq = cleanReq.replace(/(Minimum:|OS:|Processor:|Graphics:|Memory:|Storage:|DirectX:)/gi, '•');

    // 3. Trimma ner texten om den är för lång
    if (cleanReq.length > 200) {
      cleanReq = cleanReq.substring(0, 200) + "...";
    }
    // ----------------------------

    const responseData = {
      gameName: foundGame.name,
      deviceType: device || "desktop",
      ramRecommendation: cleanReq, // Nu skickar vi den tvättade texten!
      
      // Din hårdvara (Härnäst ska vi hämta denna från Vercel Postgres!)
      gpus: {
        nvidia: [
          { name: "RTX 4090", desc: "Max settings, 4K, Path Tracing" },
          { name: "RTX 4080 Super", desc: "Fantastiskt flow i 1440p/4K" },
          { name: "RTX 4070 Ti", desc: "Stabil upplevelse på High" },
          { name: "RTX 4060", desc: "Medium/High i 1080p" },
          { name: "RTX 3060", desc: "Klarar spelet på Low/Medium" }
        ],
        amd: [
          { name: "RX 7900 XTX", desc: "Max settings, 4K" },
          { name: "RX 7900 XT", desc: "Otrolig prestanda i 1440p" },
          { name: "RX 7800 XT", desc: "Mycket stabil på High" },
          { name: "RX 7600", desc: "Bra flow i 1080p" },
          { name: "RX 6600", desc: "Klarar spelet på Low" }
        ]
      },
      cpus: {
        intel: [
          { name: "Core i9-14900K", desc: "Inga flaskhalsar" },
          { name: "Core i7-13700K", desc: "Perfekt för high-end" },
          { name: "Core i5-13600K", desc: "Mest prisvärd" },
          { name: "Core i5-12400F", desc: "Klarar moderna spel väl" },
          { name: "Core i3-12100F", desc: "Minimum, kan begränsa FPS" }
        ],
        amd: [
          { name: "Ryzen 7 7800X3D", desc: "Världens bästa gaming-CPU" },
          { name: "Ryzen 9 7900X", desc: "Grym för streaming" },
          { name: "Ryzen 5 7600X", desc: "Prestanda för pengarna" },
          { name: "Ryzen 5 5600X", desc: "En stabil klassiker" },
          { name: "Ryzen 5 3600", desc: "Fungerar, men börjar bli gammal" }
        ]
      }
    };

    res.status(200).json(responseData);
  } catch (error) {
    res.status(500).json({ error: "Serverfel" });
  }
}