const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '../../data');
const DATA_PATH = path.join(DATA_DIR, 'addresses.json');

const ensureDataFile = () => {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify([], null, 2));
  }
};

const getAddresses = () => {
  ensureDataFile();
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
};

const saveAddresses = (addresses) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(addresses, null, 2));
};

module.exports = {
  create: (addressData) => {
    const { userId, name, phone, province, city, district, detail } = addressData;

    if (!name || !phone || !province || !city || !district || !detail) {
      throw new Error('请完整填写地址信息');
    }

    const addresses = getAddresses();
    const address = {
      id: uuidv4(),
      userId,
      name,
      phone,
      province,
      city,
      district,
      detail,
      createdAt: new Date().toISOString()
    };

    addresses.push(address);
    saveAddresses(addresses);
    return address;
  },

  findByUserId: (userId) => {
    const addresses = getAddresses();
    return addresses.filter((address) => address.userId === userId).reverse();
  },

  findById: (id) => {
    const addresses = getAddresses();
    return addresses.find((address) => address.id === id);
  },

  update: (id, addressData) => {
    const addresses = getAddresses();
    const index = addresses.findIndex((address) => address.id === id);

    if (index === -1) {
      throw new Error('地址不存在');
    }

    const merged = {
      ...addresses[index],
      ...addressData,
      updatedAt: new Date().toISOString()
    };

    const requiredFields = ['name', 'phone', 'province', 'city', 'district', 'detail'];
    const isMissing = requiredFields.some((field) => !merged[field]);

    if (isMissing) {
      throw new Error('请完整填写地址信息');
    }

    addresses[index] = merged;
    saveAddresses(addresses);
    return addresses[index];
  },

  delete: (id) => {
    const addresses = getAddresses();
    const index = addresses.findIndex((address) => address.id === id);

    if (index === -1) {
      throw new Error('地址不存在');
    }

    const deleted = addresses.splice(index, 1)[0];
    saveAddresses(addresses);
    return deleted;
  }
};
