const Mailing = require('../models/Mailing');
const Address = require('../models/Address');

module.exports = {
  create: (req, res) => {
    try {
      const { addressId } = req.body;
      const address = Address.findById(addressId);

      if (!address) {
        return res.status(404).json({ message: '所选地址不存在' });
      }

      if (address.userId !== req.user.id) {
        return res.status(403).json({ message: '不能使用其他用户的地址提交邮寄申请' });
      }

      const mailing = Mailing.create({ ...req.body, userId: req.user.id });
      res.status(201).json({ message: '邮寄申请提交成功', mailing });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  getAllByUser: (req, res) => {
    try {
      const mailings = Mailing.findByUserId(req.user.id).map((mailing) => ({
        ...mailing,
        address: Address.findById(mailing.addressId) || null
      }));
      res.json(mailings);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  getAllPending: (req, res) => {
    try {
      const mailings = Mailing.findAllPending();
      const result = mailings.map((mailing) => {
        const address = Address.findById(mailing.addressId);
        return { ...mailing, address };
      });
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  getOne: (req, res) => {
    try {
      const mailing = Mailing.findById(req.params.id);
      if (!mailing) {
        return res.status(404).json({ message: '邮寄记录不存在' });
      }

      if (mailing.userId !== req.user.id && req.user.role !== 'printshop') {
        return res.status(403).json({ message: '无权访问该邮寄记录' });
      }

      const address = Address.findById(mailing.addressId);
      res.json({ ...mailing, address });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  updateTrackingNumber: (req, res) => {
    try {
      const { trackingNumber } = req.body;
      const updated = Mailing.updateTrackingNumber(req.params.id, trackingNumber);
      res.json({ message: '邮寄单号已更新', mailing: updated });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
};
