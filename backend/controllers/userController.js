const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

module.exports = {
  register: async (req, res) => {
    try {
      const { username, email, password, role } = req.body;
      const user = await User.create({
        username,
        email,
        password,
        role: role || 'student'
      });

      res.status(201).json({ message: '注册成功', user });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: '请输入用户名和密码' });
      }

      const user = User.findByUsername(username);
      if (!user) {
        return res.status(401).json({ message: '用户名或密码错误' });
      }

      const isValid = await User.verifyPassword(password, user.password);
      if (!isValid) {
        return res.status(401).json({ message: '用户名或密码错误' });
      }

      const token = generateToken(user);
      res.json({
        message: '登录成功',
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role
        }
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  getProfile: (req, res) => {
    try {
      const user = User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ message: '用户不存在' });
      }

      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
};
