const db = require("../common/db");

const Chitietdonhang = {
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM chitietdonhang", (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getById: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM chitietdonhang WHERE MaChiTietDonHang = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  },

  insert: async ({ MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien }) => {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO chitietdonhang (MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const values = [MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien];

      db.query(sql, values, (err, result) => {
        if (err) return reject(err);
        resolve({ MaChiTietDonHang: result.insertId, ...values });
      });
    });
  },

  update: async (id, { MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien }) => {
    return new Promise((resolve, reject) => {
      const sql = `
        UPDATE chitietdonhang SET 
          MaDonHang = ?, MaSanPham = ?, Makichthuoc = ?, Tensanpham = ?, 
          SoLuong = ?, Tenkichthuoc = ?, Gia = ?, ThanhTien = ?
        WHERE MaChiTietDonHang = ?
      `;
      const values = [MaDonHang, MaSanPham, Makichthuoc, Tensanpham, SoLuong, Tenkichthuoc, Gia, ThanhTien, id];

      db.query(sql, values, (err, result) => {
        if (err) return reject(err);
        resolve({ message: "Cập nhật thành công!" });
      });
    });
  },

  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM chitietdonhang WHERE MaChiTietDonHang = ?", [id], (err, result) => {
        if (err) return reject(err);
        resolve({ message: "Xóa thành công!" });
      });
    });
  },
};

module.exports = Chitietdonhang;
