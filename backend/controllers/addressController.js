const Address = require('../models/Address');

module.exports = {
  create: (req, res) => {
    try {
      const address = Address.create({ ...req.body, userId: req.user.id });
      res.status(201).json({ message: '地址添加成功', address });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  getAll: (req, res) => {
    try {
      const addresses = Address.findByUserId(req.user.id);
      res.json(addresses);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  getOne: (req, res) => {
    try {
      const address = Address.findById(req.params.id);
      if (!address) {
        return res.status(404).json({ message: '地址不存在' });
      }

      if (address.userId !== req.user.id) {
        return res.status(403).json({ message: '无权访问该地址' });
      }

      res.json(address);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  update: (req, res) => {
    try {
      const address = Address.findById(req.params.id);
      if (!address) {
        return res.status(404).json({ message: '地址不存在' });
      }

      if (address.userId !== req.user.id) {
        return res.status(403).json({ message: '无权修改该地址' });
      }

      const updated = Address.update(req.params.id, req.body);
      res.json({ message: '地址更新成功', address: updated });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  delete: (req, res) => {
    try {
      const address = Address.findById(req.params.id);
      if (!address) {
        return res.status(404).json({ message: '地址不存在' });
      }

      if (address.userId !== req.user.id) {
        return res.status(403).json({ message: '无权删除该地址' });
      }

      Address.delete(req.params.id);
      res.json({ message: '地址删除成功' });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
};
