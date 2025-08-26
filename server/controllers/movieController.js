const { SavedMovie } = require('../models');

module.exports = {
  async create(req, res, next){
    try{
      const { tmdbId, title, year, genre, posterUrl, note } = req.body;
      if(!tmdbId || !title) throw { status: 400, message: 'tmdbId and title required' };
      const movie = await SavedMovie.create({ userId: req.user.id, tmdbId, title, year, genre, posterUrl, note });
      res.status(201).json(movie);
    }catch(err){ next(err); }
  },
  async list(req, res, next){
    try{
      const movies = await SavedMovie.findAll({ where: { userId: req.user.id }, order: [['id','ASC']] });
      res.json(movies);
    }catch(err){ next(err); }
  },
  async get(req, res, next){
    try{
      const movie = await SavedMovie.findOne({ where: { id: req.params.id, userId: req.user.id } });
      if(!movie) throw { status: 404, message: 'Not Found' };
      res.json(movie);
    }catch(err){ next(err); }
  },
  async update(req, res, next){
    try{
      const movie = await SavedMovie.findOne({ where: { id: req.params.id, userId: req.user.id } });
      if(!movie) throw { status: 404, message: 'Not Found' };
      const { note } = req.body;
      await movie.update({ note });
      res.json(movie);
    }catch(err){ next(err); }
  },
  async remove(req, res, next){
    try{
      const movie = await SavedMovie.findOne({ where: { id: req.params.id, userId: req.user.id } });
      if(!movie) throw { status: 404, message: 'Not Found' };
      await movie.destroy();
      res.json({ message: 'Deleted' });
    }catch(err){ next(err); }
  }
};
