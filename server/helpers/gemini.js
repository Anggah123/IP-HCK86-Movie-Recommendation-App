// server/helpers/gemini.js
async function generateRecommendations(candidates, pref) {
  const mod = await import('@google/genai');
  const { GoogleGenAI } = mod;
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = `Pilih 10 film terbaik sesuai preferensi.
  Preferensi: ${JSON.stringify(pref)}
  Kandidat: ${JSON.stringify(candidates.slice(0,15))}
  Jawab dalam format JSON array.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  try {

    const text = response.text();
    const start = text.indexOf("[");
    const end = text.lastIndexOf("]") + 1;
    return JSON.parse(text.slice(start, end));
  } catch {
    return candidates.slice(0,5).map(c => ({ title: c.title, reason: "Fallback", tmdbId: c.id }));
  }
}

module.exports = { generateRecommendations };
