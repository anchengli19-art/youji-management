const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'youji_dev_secret_key';

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '1d' }
  );
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
};

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: '未授权访问' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ message: '登录状态无效，请重新登录' });
  }

  req.user = decoded;
  next();
};

const requireRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ message: '权限不足' });
    }
    next();
  };
};

module.exports = {
  generateToken,
  verifyToken,
  authenticate,
  requireRole
};
