import { sql } from '@vercel/postgres';

// Hjälpfunktion för att tolka krav-text till poäng (1-100)
function calculateTargetScore(reqText) {
  const text = reqText.toUpperCase();
  
  // 2026-logik: Vi mappar klassiska "krav-kort" till våra scores
  if (text.includes('RTX 5070') || text.includes('RTX 4080')) return 70;
  if (text.includes('RTX 4070') || text.includes('RX 7800')) return 55;
  if (text.includes('RTX 3060') || text.includes('RX 6700')) return 32;
  if (text.includes('RTX 2060') || text.includes('GTX 1080')) return 20;
  if (text.includes('GTX 1060') || text.includes('RX 580')) return 10;
  
  return 15; // Säker standardnivå (low/medium 1080p)
}

export default async function handler(req, res) {
  const { game, device = 'desktop' } = req.query;

  if (!game) return res.status(400).json({ error: "Inget spel valt" });

  try {
    // 1. Hämta speldata från RAWG
    const rawgRes = await fetch(`https://api.rawg.io/api/games?search=${encodeURIComponent(game)}&key=${process.env.RAWG_API_KEY}&page_size=1`);
    const rawgData = await rawgRes.json();
    const foundGame = rawgData.results?.[0];
    
    // Hämta PC-kraven
    const pcPlatform = foundGame?.platforms?.find(p => p.platform.name === "PC");
    const minRequirements = pcPlatform?.requirements_en?.minimum || "";
    
    // 2. Räkna ut vad som krävs (targetScore)
    const targetScore = calculateTargetScore(minRequirements);

    // 3. Query: Hämta GPU:er, CPU:er och färdiga Maskiner
    // Vi använder parallella anrop för max hastighet
    const [gpus, cpus, machines] = await Promise.all([
      sql`SELECT * FROM gpus WHERE device_type = ${device} AND performance_score >= ${targetScore} ORDER BY performance_score DESC LIMIT 6`,
      sql`SELECT * FROM cpus WHERE device_type = ${device} AND performance_score >= ${targetScore} ORDER BY performance_score DESC LIMIT 6`,
      sql`SELECT m.*, g.name as gpu_name, c.name as cpu_name 
          FROM machines m
          JOIN gpus g ON m.gpu_id = g.id
          JOIN cpus c ON m.cpu_id = c.id
          WHERE m.device_type = ${device} AND m.performance_score >= ${targetScore}
          ORDER BY m.performance_score DESC LIMIT 3`
    ]);

    // 4. Formatera svaret till Frontend
    return res.status(200).json({
      gameName: foundGame?.name || game,
      gameImage: foundGame?.background_image,
      targetScore: targetScore,
      requirementsText: minRequirements,
      
      // Gruppera GPU:er
      gpus: {
        nvidia: gpus.rows.filter(g => g.brand === 'NVIDIA').map(g => ({
          name: g.name,
          score: g.performance_score,
          tier: g.performance_score >= 80 ? 'BiS' : 'High'
        })),
        amd: gpus.rows.filter(g => g.brand === 'AMD').map(g => ({
          name: g.name,
          score: g.performance_score,
          tier: g.performance_score >= 80 ? 'BiS' : 'High'
        }))
      },
      
      // Gruppera CPU:er
      cpus: {
        intel: cpus.rows.filter(c => c.brand === 'Intel').map(c => ({
          name: c.name,
          score: c.performance_score
        })),
        amd: cpus.rows.filter(c => c.brand === 'AMD').map(c => ({
          name: c.name,
          score: c.performance_score
        }))
      },

      // Färdiga maskiner (Laptops/Pre-builts)
      machines: machines.rows.map(m => ({
        name: m.name,
        brand: m.brand,
        specs: `${m.gpu_name}, ${m.cpu_name}, ${m.ram_gb}GB RAM`,
        score: m.performance_score
      }))
    });

  } catch (error) {
    console.error("BiS Error:", error);
    return res.status(500).json({ error: "Kunde inte generera BiS-resultat" });
  }
}