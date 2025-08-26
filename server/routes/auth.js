
/**
 * @openapi
 * /auth/google:
 *   post:
 *     summary: Login with Google OAuth (return JWT)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               idToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: JWT token
 */

const router = require('express').Router();
const { googleLogin } = require('../controllers/authController');
router.post('/google', googleLogin);
module.exports = router;
