// api/search.js
export default async function handler(req, res) {
  const { q } = req.query;
  const apiKey = process.env.RAWG_API_KEY;

  if (!q || q.length < 2) {
    return res.status(200).json([]);
  }

  try {
    const response = await fetch(
      `https://api.rawg.io/api/games?search=${encodeURIComponent(q)}&key=${apiKey}&page_size=5`
    );
    const data = await response.json();
    
    // Vi skickar bara tillbaka det viktigaste för att hålla det snabbt
    const suggestions = data.results.map(game => ({
      id: game.id,
      name: game.name,
      image: game.background_image,
      released: game.released?.split('-')[0]
    }));

    res.status(200).json(suggestions);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta förslag" });
  }
}