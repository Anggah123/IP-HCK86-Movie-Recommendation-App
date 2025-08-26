const {OAuth2Client} = require('google-auth-library');
const { User } = require('../models');
const { sign } = require('../helpers/jwt');

const client = new OAuth2Client();

module.exports = {
  async googleLogin(req, res, next){
    try{
      const { idToken } = req.body;
      if(!idToken) throw { status: 400, message: 'idToken required' };
      const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID
      });
      const payload = ticket.getPayload();
      const [user] = await User.findOrCreate({
        where: { email: payload.email },
        defaults: { name: payload.name || payload.email, googleId: payload.sub }
      });
      const access_token = sign({ id: user.id, email: user.email });
      res.json({ access_token });
    }catch(err){
      next(err);
    }
  }
};
