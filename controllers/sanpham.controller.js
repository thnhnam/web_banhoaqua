const Sanpham = require('../models/sanpham.model');

module.exports = {
  // Lấy tất cả sản phẩm
  getAll: async (req, res) => {
    try {
      const sanphams = await Sanpham.getAll();
      res.json(sanphams);
    } catch (error) {
      console.error('Error in getAll:', error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Lấy sản phẩm theo ID
  getById: async (req, res) => {
    try {
      const sanpham = await Sanpham.getById(req.params.id);
      if (!sanpham) {
        return res.status(404).json({ error: "Không tìm thấy sản phẩm!" });
      }
      res.json(sanpham);
    } catch (error) {
      console.error("Error in getById:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Thêm sản phẩm mới
  insert: async (req, res) => {
    try {
      const { TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN } = req.body;

      if (!TenSanPham) {
        return res.status(400).json({ error: "Thiếu thông tin tên sản phẩm!" });
      }

      const result = await Sanpham.insert({ TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN });
      res.status(201).json(result);
    } catch (error) {
      console.error("Error adding product:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Cập nhật thông tin sản phẩm
  update: async (req, res) => {
    try {
      const { TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN } = req.body;
      const { id } = req.params;

      if (!TenSanPham) {
        return res.status(400).json({ error: "Thiếu thông tin tên sản phẩm!" });
      }

      const result = await Sanpham.update(id, { TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN });
      res.json(result);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Xóa sản phẩm theo ID
  delete: async (req, res) => {
    try {
      const result = await Sanpham.delete(req.params.id);
      res.json(result);
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  }
};
