
/**
 * @openapi
 * /tmdb/popular:
 *   get:
 *     summary: Get popular movies from TMDb
 *     responses:
 *       200:
 *         description: OK
 * /tmdb/search:
 *   get:
 *     summary: Search movies on TMDb
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 * /tmdb/detail/{tmdbId}:
 *   get:
 *     summary: Get movie detail by TMDb ID
 *     parameters:
 *       - in: path
 *         name: tmdbId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 */

const router = require('express').Router();
const ctrl = require('../controllers/tmdbController');
router.get('/popular', ctrl.popular);
router.get('/search', ctrl.search);
router.get('/detail/:tmdbId', ctrl.detail);
module.exports = router;
