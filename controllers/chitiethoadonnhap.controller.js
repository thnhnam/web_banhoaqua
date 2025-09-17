const Chitiethoadonnhap = require("../models/chitiethoadonnhap.model");

module.exports = {
  getAll: async (req, res) => {
    try {
      const records = await Chitiethoadonnhap.getAll();
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  getById: async (req, res) => {
    try {
      const record = await Chitiethoadonnhap.getById(req.params.id);
      if (!record) return res.status(404).json({ error: "Không tìm thấy chi tiết hóa đơn!" });
      res.json(record);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  insert: async (req, res) => {
    try {
      console.log("📥 Dữ liệu nhận từ Postman:", req.body);
      const { MaHoaDonNhap, MaSanPham, SoLuong, ThanhTien } = req.body;
      
      if (!MaHoaDonNhap || !MaSanPham || SoLuong === undefined) {
        return res.status(400).json({ error: "Thiếu thông tin chi tiết hóa đơn!" });
      }
      
      const result = await Chitiethoadonnhap.insert({ MaHoaDonNhap, MaSanPham, SoLuong, ThanhTien });
      res.status(201).json(result);
    } catch (error) {
      console.error("❌ Lỗi khi thêm chi tiết hóa đơn:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  update: async (req, res) => {
    try {
      console.log("📥 Dữ liệu cập nhật nhận từ client:", req.body);
      const { MaHoaDonNhap, MaSanPham, SoLuong, ThanhTien } = req.body;
      const { id } = req.params;
      
      if (!MaHoaDonNhap || !MaSanPham || SoLuong === undefined) {
        return res.status(400).json({ error: "Thiếu thông tin chi tiết hóa đơn!" });
      }
      
      const result = await Chitiethoadonnhap.update(id, { MaHoaDonNhap, MaSanPham, SoLuong, ThanhTien });
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật chi tiết hóa đơn:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await Chitiethoadonnhap.delete(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  }
};
