const Nhacungcap = require("../models/nhacungcap.model");

module.exports = {
  getAll: async (req, res) => {
    try {
      const nhacungcaps = await Nhacungcap.getAll();
      res.json(nhacungcaps);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  getById: async (req, res) => {
    try {
      const nhacungcap = await Nhacungcap.getById(req.params.id);
      if (!nhacungcap) return res.status(404).json({ error: "Không tìm thấy nhà cung cấp!" });
      res.json(nhacungcap);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  insert: async (req, res) => {
    try {
      console.log("📥 Dữ liệu nhận từ client:", req.body);
      const { TenNhaCungCap, NguoiLienHe, SoDienThoai, Email } = req.body;

      if (!TenNhaCungCap || !SoDienThoai || !Email) {
        return res.status(400).json({ error: "Thiếu thông tin nhà cung cấp!" });
      }

      const result = await Nhacungcap.insert({ TenNhaCungCap, NguoiLienHe, SoDienThoai, Email });
      res.status(201).json(result);
    } catch (error) {
      console.error("❌ Lỗi khi thêm nhà cung cấp:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  update: async (req, res) => {
    try {
      console.log("📥 Dữ liệu cập nhật từ client:", req.body);
      const { TenNhaCungCap, NguoiLienHe, SoDienThoai, Email } = req.body;
      const { id } = req.params;

      if (!TenNhaCungCap || !SoDienThoai || !Email) {
        return res.status(400).json({ error: "Thiếu thông tin nhà cung cấp!" });
      }

      const result = await Nhacungcap.update(id, { TenNhaCungCap, NguoiLienHe, SoDienThoai, Email });
      res.json(result);
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật nhà cung cấp:", error);
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await Nhacungcap.delete(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  }
};