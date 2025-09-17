const Donhang = require("../models/donhang.model");

const donhangController = {
  getAll: async (req, res) => {
    try {
      const data = await Donhang.getAll();
      res.json(data);
    } catch (err) {
      console.error("Lỗi khi lấy danh sách đơn hàng:", err);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  getById: async (req, res) => {
    try {
      const data = await Donhang.getById(req.params.id);
      if (!data) {
        return res.status(404).json({ error: "Không tìm thấy đơn hàng" });
      }
      res.json(data);
    } catch (err) {
      console.error("Lỗi khi lấy đơn hàng theo ID:", err);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  insert: async (req, res) => {
    try {
      const result = await Donhang.insert(req.body);
      res.status(201).json(result);
    } catch (err) {
      console.error("Lỗi khi thêm đơn hàng:", err.message);
      if (err.message.includes("Mã khách hàng không tồn tại")) {
        res.status(400).json({ error: "Mã khách hàng không tồn tại" });
      } else {
        res.status(500).json({ error: "Lỗi server" });
      }
    }
  },

  update: async (req, res) => {
    try {
      const result = await Donhang.update(req.params.id, req.body);
      res.json(result);
    } catch (err) {
      console.error("Lỗi khi cập nhật đơn hàng:", err.message);
      res.status(500).json({ error: err.message || "Lỗi server" });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await Donhang.delete(req.params.id);
      res.json(result);
    } catch (err) {
      console.error("Lỗi khi xóa đơn hàng:", err);
      res.status(500).json({ error: "Lỗi server" });
    }
  },
};

module.exports = donhangController;
