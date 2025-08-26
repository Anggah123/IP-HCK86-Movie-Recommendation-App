const { tmdb, authParams } = require('../helpers/tmdb');

module.exports = {
  async popular(req, res, next){
    try{
      const page = req.query.page || 1;
      const { data } = await tmdb.get('/movie/popular', { ...authParams(), params: { ...authParams().params, page } });
      res.json(data);
    }catch(err){ next(err); }
  },
  async search(req, res, next){
    try{
      const query = req.query.query || '';
      const page = req.query.page || 1;
      const { data } = await tmdb.get('/search/movie', { ...authParams(), params: { ...authParams().params, query, page } });
      res.json(data);
    }catch(err){ next(err); }
  },
  async detail(req, res, next){
    try{
      const id = req.params.tmdbId;
      const { data } = await tmdb.get(`/movie/${id}`, authParams());
      res.json(data);
    }catch(err){ next(err); }
  }
};
