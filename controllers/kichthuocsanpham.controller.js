const KichThuocSanPham = require("../models/kichthuocsanpham.model");

module.exports = {
  // Lấy tất cả kích thước sản phẩm
  getAll: async (req, res) => {
    try {
      const kichthuocs = await KichThuocSanPham.getAll();
      res.json(kichthuocs);
    } catch (error) {
      console.error('Error in getAll:', error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Lấy kích thước sản phẩm theo ID
  getById: async (req, res) => {
    try {
      const kichthuoc = await KichThuocSanPham.getById(req.params.id);
      if (!kichthuoc) {
        return res.status(404).json({ error: "Không tìm thấy kích thước sản phẩm!" });
      }
      res.json(kichthuoc);
    } catch (error) {
      console.error("Error in getById:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },
  // Thêm kích thước sản phẩm mới
  insert: async (req, res) => {
    try {
      const { Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton } = req.body;

      // Kiểm tra thông tin cần thiết
      if (!Masanpham || !Tenkichhuoc) {
        return res.status(400).json({ error: "Thiếu thông tin mã sản phẩm hoặc tên kích thước!" });
      }

      const result = await KichThuocSanPham.insert({ Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton });
      res.status(201).json({ message: "Thêm kích thước sản phẩm thành công!", data: result });
    } catch (error) {
      console.error("Error adding kichthuoc:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Cập nhật thông tin kích thước sản phẩm
  update: async (req, res) => {
    try {
      const { Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton } = req.body;
      const { id } = req.params;

      // Kiểm tra thông tin cần thiết
      if (!Tenkichhuoc) {
        return res.status(400).json({ error: "Thiếu thông tin tên kích thước!" });
      }

      const result = await KichThuocSanPham.update(id, { Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton });
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Không tìm thấy kích thước sản phẩm để cập nhật" });
      }
      res.json({ message: "Kích thước sản phẩm đã được cập nhật", data: result });
    } catch (error) {
      console.error("Error updating kichthuoc:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Xóa kích thước sản phẩm theo ID
  delete: async (req, res) => {
    try {
      const result = await KichThuocSanPham.delete(req.params.id);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Không tìm thấy kích thước sản phẩm để xóa" });
      }
      res.json({ message: "Kích thước sản phẩm đã được xóa", data: result });
    } catch (error) {
      console.error("Error deleting kichthuoc:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  }
};
