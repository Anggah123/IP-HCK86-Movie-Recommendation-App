
/**
 * @openapi
 * /movies:
 *   get:
 *     summary: List saved movies (requires JWT)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *   post:
 *     summary: Save a movie from TMDb (requires JWT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               tmdbId: { type: integer }
 *               title: { type: string }
 *               year: { type: integer }
 *               genre: { type: string }
 *               posterUrl: { type: string }
 *               note: { type: string }
 *     responses:
 *       201:
 *         description: Created
 * /movies/{id}:
 *   get:
 *     summary: Get saved movie by id (requires JWT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: OK }
 *   put:
 *     summary: Update note (requires JWT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               note: { type: string }
 *     responses:
 *       200: { description: OK }
 *   delete:
 *     summary: Delete saved movie (requires JWT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: OK }
 */

const router = require('express').Router();
const auth = require('../middlewares/authentication');
const ctrl = require('../controllers/movieController');
router.use(auth);
router.post('/', ctrl.create);
router.get('/', ctrl.list);
router.get('/:id', ctrl.get);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);
module.exports = router;
