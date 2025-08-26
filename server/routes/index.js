const router = require('express').Router();
const auth = require('./auth');
const tmdb = require('./tmdb');
const movies = require('./movies');
const ai = require('./ai');

router.use('/auth', auth);
router.use('/tmdb', tmdb);
router.use('/movies', movies);
router.use('/ai', ai);

module.exports = router;
