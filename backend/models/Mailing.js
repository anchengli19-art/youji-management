const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '../../data');
const DATA_PATH = path.join(DATA_DIR, 'mailings.json');

const ensureDataFile = () => {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify([], null, 2));
  }
};

const getMailings = () => {
  ensureDataFile();
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
};

const saveMailings = (mailings) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(mailings, null, 2));
};

module.exports = {
  create: (mailingData) => {
    const { userId, addressId, materials } = mailingData;

    if (!addressId || !materials || !materials.trim()) {
      throw new Error('请填写完整的邮寄申请信息');
    }

    const mailings = getMailings();
    const mailing = {
      id: uuidv4(),
      userId,
      addressId,
      materials: materials.trim(),
      status: 'pending',
      trackingNumber: null,
      createdAt: new Date().toISOString()
    };

    mailings.push(mailing);
    saveMailings(mailings);
    return mailing;
  },

  findByUserId: (userId) => {
    const mailings = getMailings();
    return mailings.filter((mailing) => mailing.userId === userId).reverse();
  },

  findAllPending: () => {
    const mailings = getMailings();
    return mailings.filter((mailing) => mailing.status === 'pending').reverse();
  },

  findById: (id) => {
    const mailings = getMailings();
    return mailings.find((mailing) => mailing.id === id);
  },

  updateTrackingNumber: (id, trackingNumber) => {
    const normalizedTrackingNumber = `${trackingNumber || ''}`.trim();

    if (!normalizedTrackingNumber) {
      throw new Error('请输入邮寄单号');
    }

    const mailings = getMailings();
    const index = mailings.findIndex((mailing) => mailing.id === id);

    if (index === -1) {
      throw new Error('邮寄记录不存在');
    }

    mailings[index].trackingNumber = normalizedTrackingNumber;
    mailings[index].status = 'shipped';
    mailings[index].updatedAt = new Date().toISOString();
    saveMailings(mailings);
    return mailings[index];
  }
};
