const db = require("../common/db");

const ChiTietHoaDonNhap = {
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM chitiethoadonnhap", (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getById: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM chitiethoadonnhap WHERE MaChiTietHoaDon = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  },

  getByHoaDonNhap: async (maHoaDonNhap) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM chitiethoadonnhap WHERE MaHoaDonNhap = ?", [maHoaDonNhap], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  insert: async (chitiet) => {
    return new Promise((resolve, reject) => {
      db.query("INSERT INTO chitiethoadonnhap SET ?", chitiet, (err, res) => {
        if (err) reject(err);
        resolve({ id: res.insertId, ...chitiet });
      });
    });
  },

  update: async (id, chitiet) => {
    return new Promise((resolve, reject) => {
      db.query("UPDATE chitiethoadonnhap SET ? WHERE MaChiTietHoaDon = ?", [chitiet, id], (err, res) => {
        if (err) reject(err);
        resolve({ message: `✅ Cập nhật chi tiết hóa đơn nhập có ID = ${id} thành công` });
      });
    });
  },

  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM chitiethoadonnhap WHERE MaChiTietHoaDon = ?", [id], (err, res) => {
        if (err) reject(err);
        resolve({ message: `🗑️ Xóa chi tiết hóa đơn nhập có ID = ${id} thành công` });
      });
    });
  }
};

module.exports = ChiTietHoaDonNhap;
