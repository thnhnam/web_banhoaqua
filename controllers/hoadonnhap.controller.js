const HoaDonNhap = require("../models/hoadonnhap.model");

module.exports = {
  getAll: async (req, res) => {
    try {
      const hoadonnhaps = await HoaDonNhap.getAll();
      res.json(hoadonnhaps);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  getById: async (req, res) => {
    try {
      const hoadonnhap = await HoaDonNhap.getById(req.params.id);
      if (!hoadonnhap) return res.status(404).json({ error: "Không tìm thấy hóa đơn nhập!" });
      res.json(hoadonnhap);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  insert: async (req, res) => {
    try {
      console.log("📥 Dữ liệu nhận từ Postman:", req.body);

      const { MaNhaCungCap, TongTien } = req.body;
      if (MaNhaCungCap === undefined || TongTien === undefined) {
        return res.status(400).json({ error: "Thiếu thông tin hóa đơn nhập!" });
      }

      const result = await HoaDonNhap.insert({ MaNhaCungCap, TongTien });
      res.status(201).json(result);
    } catch (error) {
      console.error("❌ Lỗi khi thêm hóa đơn nhập:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  update: async (req, res) => {
    try {
      console.log("📥 Dữ liệu cập nhật nhận từ client:", req.body);

      const { MaNhaCungCap, TongTien } = req.body;
      const { id } = req.params;

      if (MaNhaCungCap === undefined || TongTien === undefined) {
        return res.status(400).json({ error: "Thiếu thông tin hóa đơn nhập!" });
      }

      const result = await HoaDonNhap.update(id, { MaNhaCungCap, TongTien });
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật hóa đơn nhập:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await HoaDonNhap.delete(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  }
};