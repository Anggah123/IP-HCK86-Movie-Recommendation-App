const { verify } = require('../helpers/jwt');
const { User } = require('../models');
module.exports = async function(req, res, next){
  try{
    const auth = req.headers.authorization || '';
    const token = auth.replace('Bearer ', '');
    const payload = verify(token);
    const user = await User.findByPk(payload.id);
    if(!user) throw { status: 401, message: 'Invalid token' };
    req.user = { id: user.id, email: user.email, name: user.name };
    next();
  }catch(err){
    next({ status: 401, message: 'Unauthorized' });
  }
};
