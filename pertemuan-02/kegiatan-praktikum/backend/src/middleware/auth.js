const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      status: false,
      message: 'Token autentikasi diperlukan.',
    });
  }

  const token = authorization.split(' ')[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({
      status: false,
      message: 'Token tidak valid atau sudah kedaluwarsa.',
    });
  }
};

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        status: false,
        message: 'Anda tidak memiliki hak akses.',
      });
    }

    next();
  };
};

module.exports = { requireAuth, requireRole };
