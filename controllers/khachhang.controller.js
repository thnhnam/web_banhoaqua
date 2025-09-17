const Khachhang = require("../models/khachhang.model");

module.exports = {
  getAll: async (req, res) => {
    try {
      const khachhangs = await Khachhang.getAll();
      res.json(khachhangs);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  getById: async (req, res) => {
    try {
      const khachhang = await Khachhang.getById(req.params.id);
      if (!khachhang) return res.status(404).json({ error: "Không tìm thấy khách hàng!" });
      res.json(khachhang);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  insert: async (req, res) => {
    try {
      console.log("📥 Dữ liệu nhận từ client:", req.body);
      const { TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem = 0 } = req.body;

      if (!TenKhachHang || !Email || !SoDienThoai || !DiaChi) {
        return res.status(400).json({ error: "Thiếu thông tin khách hàng!" });
      }

      const result = await Khachhang.insert({ TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem });
      res.status(201).json(result);
    } catch (error) {
      console.error("❌ Lỗi khi thêm khách hàng:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  update: async (req, res) => {
    try {
      console.log("📥 Dữ liệu cập nhật nhận từ client:", req.body);
      const { TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem } = req.body;
      const { id } = req.params;

      if (!TenKhachHang || !Email || !SoDienThoai || !DiaChi) {
        return res.status(400).json({ error: "Thiếu thông tin khách hàng!" });
      }

      const result = await Khachhang.update(id, { TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem });
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật khách hàng:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await Khachhang.delete(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  // ✅ Thêm mới: Cộng điểm tích lũy cho khách hàng
  congDiem: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await Khachhang.incrementTichDiem(id);
      res.json({ message: "Đã cộng 1 điểm tích lũy!", result });
    } catch (error) {
      console.error("❌ Lỗi khi cộng điểm tích lũy:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  }
};
