const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: 'Access denied',
      });
    }

    const decoded = jwt.verify(token, 'secretkey123');

    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).json({
      message: 'Invalid token',
    });
  }
};

module.exports = authMiddleware;
