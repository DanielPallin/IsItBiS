import { sql } from '@vercel/postgres';

// 1. THE SUPER SMART PARSER (Text + Utgivningsår)
function calculateTargetScore(reqText, releaseDate) {
  const text = (reqText || "").toUpperCase();
  let score = 0;

  // Letar efter faktiska grafikkort i texten (Regex)
  if (/RTX (5090|5080|4090|4080|7900 XTX)/.test(text)) score = 75;
  else if (/RTX (5070|4070|3080|RX 7800|RX 6800)/.test(text)) score = 55;
  else if (/RTX (5060|4060|3060|2080|RX 7600|RX 6700)/.test(text)) score = 35;
  else if (/RTX 2060|GTX (1080|1660|1070)|RX (5700|5600)/.test(text)) score = 20;
  else if (/GTX (1060|1050|970|960)|RX (580|570|480)/.test(text)) score = 10;

  // Om RAWG ger oss skräptext (vilket händer ofta), använd utgivningsåret!
  if (score === 0) {
    const year = releaseDate ? parseInt(releaseDate.split('-')[0]) : 2020;
    if (year >= 2025) score = 40;      // Nya tunga titlar (UE5 etc)
    else if (year >= 2023) score = 30; // Modern standard
    else if (year >= 2020) score = 20; // Pandemi-eran
    else if (year >= 2015) score = 10; // PS4-eran
    else score = 5;                    // Potatis-spel
  }
  
  return score;
}

// 3. THE SMART RAM PARSER (Kopplad till hur tungt spelet är)
function extractRamData(reqText, baseScore) {
  let minParsed = 0;
  
  // 1. Försök läsa av vad spelet faktiskt kräver i texten
  if (reqText) {
    const match = reqText.match(/(?:memory|ram).*?(\d+)\s*gb/i) || reqText.match(/(\d+)\s*gb\s*ram/i);
    if (match && match[1]) {
      minParsed = parseInt(match[1]);
    }
  }

  // 2. Om texten är trasig, gissa baserat på "baseScore" från grafikkorts-logiken
  let baseRam = 8;
  if (minParsed > 0) {
    baseRam = minParsed;
  } else {
    if (baseScore <= 10) baseRam = 4;      // Retro/Lätta indie-spel
    else if (baseScore <= 25) baseRam = 8; // Standard 1080p-spel
    else baseRam = 16;                     // Tunga moderna spel
  }

  // 3. Fördela de 5 nivåerna (8, 16, 32, 64, 96) logiskt
  let minimum, uncommon, recommended, ultra, bis;

  if (baseRam <= 4) {
    // Kategori: Retro (Populous, CS:GO, Half-Life 2)
    minimum = 8;      // Går knappt att köpa mindre än 8GB idag
    uncommon = 8;
    recommended = 8;  // Helt onödigt med mer för dessa spel
    ultra = 16;       // Om man kör mycket i bakgrunden
    bis = 32;         // Absolut max för en "Retro-BiS"
  } 
  else if (baseRam <= 8) {
    // Kategori: Medium (GTA V, Witcher 3)
    minimum = 8;
    uncommon = 16;
    recommended = 16;
    ultra = 32;
    bis = 64;
  } 
  else if (baseRam <= 16) {
    // Kategori: AAA (Cyberpunk, Alan Wake 2)
    minimum = 16;
    uncommon = 16;
    recommended = 32;
    ultra = 64;
    bis = 96;
  } 
  else {
    // Kategori: Extremt (Flight Sim 2024, Star Citizen)
    minimum = 32;
    uncommon = 32;
    recommended = 64;
    ultra = 96;
    bis = 96; 
  }

  return { minimum, uncommon, recommended, ultra, bis };
}

// 2. THE FITNESS ENGINE (Nu med 5 nivåer, inklusive Uncommon!)
function extractTiers(components, baseScore) {
  if (!components || components.length === 0) return [];

  const usedIds = new Set();
  const results = [];

  // Vi bygger 5 dynamiska targets. 
  // "Uncommon" lägger sig perfekt mellan Minimum och Rekommenderat.
  const targets = [
    { tier: 'BiS (Max)', target: 100 },
    { tier: 'Ultra', target: Math.min(85, Math.floor(baseScore * 2.2 + 10)) },
    { tier: 'Rekommenderat', target: Math.min(65, Math.floor(baseScore * 1.5 + 5)) },
    { tier: 'Uncommon', target: Math.floor(baseScore * 1.2 + 2) }, // <-- NY NIVÅ!
    { tier: 'Minimum', target: baseScore }
  ];

  targets.forEach(level => {
    let bestMatch = null;
    let bestFitness = Infinity;

    components.forEach(comp => {
      // Hoppa över kort som redan valts i en högre/lägre tier
      if (usedIds.has(comp.id)) return;

      const distance = Math.abs(comp.performance_score - level.target);
      const isCurrentGen = /(RTX 50|RX 8|Core Ultra|Ryzen 9000)/i.test(comp.name);
      const isModernGen = /(RTX 40|RX 7|i9-14|i7-14|i5-14|Ryzen 7000)/i.test(comp.name);

      let fitnessPenalty = distance;

      if (comp.performance_score < level.target) {
        fitnessPenalty += 8; 
      }

      // VIP-PASS FÖR MODERNA KORT
      if (isCurrentGen) {
        fitnessPenalty -= 10; 
      } else if (isModernGen) {
        fitnessPenalty -= 5;  
      }

      if (fitnessPenalty < bestFitness) {
        bestFitness = fitnessPenalty;
        bestMatch = comp;
      }
    });

    if (bestMatch) {
      results.push({
        name: bestMatch.name,
        score: bestMatch.performance_score,
        tier: level.tier
      });
      usedIds.add(bestMatch.id);
    }
  });

  // Tvinga arrayen att ligga BiS -> Ultra -> Rek -> Uncommon -> Min
  return results.sort((a, b) => b.score - a.score);
}

export default async function handler(req, res) {
  const { game, device = 'desktop' } = req.query;

  if (!game) return res.status(400).json({ error: "Inget spel valt" });

  try {
    const rawgRes = await fetch(`https://api.rawg.io/api/games?search=${encodeURIComponent(game)}&key=${process.env.RAWG_API_KEY}&page_size=1`);
    const rawgData = await rawgRes.json();
    const foundGame = rawgData.results?.[0];
    
    const pcPlatform = foundGame?.platforms?.find(p => p.platform.name === "PC");
    const minRequirements = pcPlatform?.requirements_en?.minimum || "";
    const releaseDate = foundGame?.released; // Hämta release date för fallback!
    
    // Skicka in BÅDE text och årtal
    const targetScore = calculateTargetScore(minRequirements, releaseDate);

    // Hämta hela biblioteket för den enheten (inga filters)
    const [gpus, cpus, machines] = await Promise.all([
      sql`SELECT * FROM gpus WHERE device_type = ${device}`,
      sql`SELECT * FROM cpus WHERE device_type = ${device}`,
      sql`SELECT m.*, g.name as gpu_name, c.name as cpu_name 
          FROM machines m
          JOIN gpus g ON m.gpu_id = g.id
          JOIN cpus c ON m.cpu_id = c.id
          WHERE m.device_type = ${device}`
    ]);

    return res.status(200).json({
      gameName: foundGame?.name || game,
      gameImage: foundGame?.background_image,
      targetScore: targetScore, // Perfekt att debugga med i frontend!

      // HÄR ÄR DEN MAGISKA UPPDATERINGEN FÖR RAM:
      ramData: extractRamData(minRequirements, targetScore),
      
      gpus: {
        nvidia: extractTiers(gpus.rows.filter(g => g.brand === 'NVIDIA'), targetScore),
        amd: extractTiers(gpus.rows.filter(g => g.brand === 'AMD'), targetScore)
      },
      
      cpus: {
        intel: extractTiers(cpus.rows.filter(c => c.brand === 'Intel'), targetScore),
        amd: extractTiers(cpus.rows.filter(c => c.brand === 'AMD'), targetScore)
      },

      machines: extractTiers(machines.rows, targetScore).map(m => ({
        name: m.name,
        brand: m.brand || 'Custom',
        score: m.score,
        tier: m.tier
      }))
    });

  } catch (error) {
    console.error("BiS Error:", error);
    return res.status(500).json({ error: "Kunde inte generera BiS-resultat" });
  }
}