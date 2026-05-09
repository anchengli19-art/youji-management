const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '../../data');
const DATA_PATH = path.join(DATA_DIR, 'users.json');

const ensureDataFile = () => {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify([], null, 2));
  }
};

const getUsers = () => {
  ensureDataFile();
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
};

const saveUsers = (users) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(users, null, 2));
};

module.exports = {
  create: async (userData) => {
    const { username, email, password, role = 'student' } = userData;

    if (!username || !email || !password) {
      throw new Error('用户名、邮箱和密码不能为空');
    }

    const users = getUsers();
    const existing = users.find(
      (user) => user.username === username || user.email === email
    );

    if (existing) {
      throw new Error('用户名或邮箱已存在');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: uuidv4(),
      username,
      email,
      password: hashedPassword,
      role,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers(users);

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    };
  },

  findByUsername: (username) => {
    const users = getUsers();
    return users.find((user) => user.username === username);
  },

  findById: (id) => {
    const users = getUsers();
    return users.find((user) => user.id === id);
  },

  verifyPassword: async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
  }
};
