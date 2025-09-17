const Chitietdonhang = require("../models/chitietdonhang.model");

module.exports = {
  getAll: async (req, res) => {
    try {
      const result = await Chitietdonhang.getAll();
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi getAll:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  getById: async (req, res) => {
    try {
      const result = await Chitietdonhang.getById(req.params.id);
      if (!result) return res.status(404).json({ error: "Không tìm thấy chi tiết đơn hàng!" });
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi getById:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  insert: async (req, res) => {
    try {
      const {
        MaDonHang,
        MaSanPham,
        Makichthuoc,
        Tensanpham,
        SoLuong,
        Tenkichthuoc,
        Gia,
        ThanhTien
      } = req.body;

      if (
        !MaDonHang || !MaSanPham || !Makichthuoc || !Tensanpham || SoLuong === undefined ||
        !Tenkichthuoc || Gia === undefined || ThanhTien === undefined
      ) {
        return res.status(400).json({ error: "Thiếu thông tin chi tiết đơn hàng!" });
      }

      const result = await Chitietdonhang.insert({
        MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien
      });

      res.status(201).json(result);
    } catch (error) {
      console.error("❌ Lỗi insert:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  update: async (req, res) => {
    try {
      const { id } = req.params;
      const {
        MaDonHang,
        MaSanPham,
        Makichthuoc,
        Tensanpham,
        SoLuong,
        Tenkichthuoc,
        Gia,
        ThanhTien
      } = req.body;

      const result = await Chitietdonhang.update(id, {
        MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien
      });

      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi update:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await Chitietdonhang.delete(req.params.id);
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi delete:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  }
};
