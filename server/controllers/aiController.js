const { tmdb, authParams } = require('../helpers/tmdb');
const { generateRecommendations } = require('../helpers/gemini');

module.exports = {
  async recommend(req, res, next){
    try{
      const { genre, yearFrom, yearTo, query } = req.body || {};
      // Fetch kandidat sederhana
      const params = { ...authParams().params, sort_by: 'popularity.desc', page: 1 };
      if(yearFrom) params['primary_release_date.gte'] = `${yearFrom}-01-01`;
      if(yearTo) params['primary_release_date.lte'] = `${yearTo}-12-31`;
      let data;
      if(query){
        const r = await tmdb.get('/search/movie', { params: { ...params, query } });
        data = r.data;
      } else {
        const r = await tmdb.get('/discover/movie', { params });
        data = r.data;
      }
      const candidates = (data.results || []).map(m => ({
        id: m.id, title: m.title, overview: m.overview, year: (m.release_date||'').slice(0,4)
      }));
      const selections = await generateRecommendations(candidates, { genre, yearFrom, yearTo });
      res.json({ recommendations: selections });
    }catch(err){ next(err); }
  }
};
