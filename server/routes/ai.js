
/**
 * @openapi
 * /ai/recommendations:
 *   post:
 *     summary: Get AI movie recommendations (requires JWT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               genre: { type: string }
 *               yearFrom: { type: integer }
 *               yearTo: { type: integer }
 *               query: { type: string }
 *     responses:
 *       200:
 *         description: OK
 */

const router = require('express').Router();
const auth = require('../middlewares/authentication');
const { recommend } = require('../controllers/aiController');
router.use(auth);
router.post('/recommendations', recommend);
module.exports = router;
