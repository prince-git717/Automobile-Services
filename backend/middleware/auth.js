const jwt = require('jsonwebtoken');
const dbEngine = require('../utils/dbEngine');

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    const token = authHeader ? authHeader.replace('Bearer ', '') : null;
    
    if (!token) {
      return res.status(401).json({ message: 'No authentication token provided. Authorization denied.' });
    }
    
    const secret = process.env.JWT_SECRET || 'super_secret_cyber_garage_token_key_12345';
    const decoded = jwt.verify(token, secret);
    
    const user = await dbEngine.users.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User matching this token was not found.' });
    }
    
    // Convert Mongoose document or clone plain object
    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    };
    req.token = token;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is invalid or expired. Authorization denied.' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Administrator privileges required.' });
  }
};

module.exports = { auth, admin };
