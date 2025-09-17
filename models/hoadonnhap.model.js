const db = require("../common/db");

const HoaDonNhap = {
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM hoadonnhap", (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getById: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM hoadonnhap WHERE MaHoaDonNhap = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  },

  insert: async (hoadonnhap) => {
    return new Promise((resolve, reject) => {
      const { MaNhaCungCap, TongTien } = hoadonnhap;
      if (MaNhaCungCap === undefined || TongTien === undefined) {
        return reject(new Error("Thiếu thông tin hóa đơn nhập!"));
      }

      const sql = "INSERT INTO hoadonnhap (MaNhaCungCap, TongTien) VALUES (?, ?)";
      db.query(sql, [MaNhaCungCap, TongTien], (err, result) => {
        if (err) {
          console.error("❌ Lỗi khi thêm hóa đơn nhập:", err);
          return reject(new Error("Lỗi SQL: " + err.message));
        }

        resolve({ message: "Thêm hóa đơn nhập thành công!", id: result.insertId });
      });
    });
  },

  update: async (id, hoadonnhap) => {
    return new Promise((resolve, reject) => {
      const { MaNhaCungCap, TongTien } = hoadonnhap;
      if (MaNhaCungCap === undefined || TongTien === undefined) {
        return reject(new Error("Thiếu thông tin hóa đơn nhập!"));
      }

      const sql = "UPDATE hoadonnhap SET MaNhaCungCap = ?, TongTien = ? WHERE MaHoaDonNhap = ?";
      db.query(sql, [MaNhaCungCap, TongTien, id], (err, result) => {
        if (err) {
          console.error("❌ Lỗi khi cập nhật hóa đơn nhập:", err);
          return reject(new Error("Lỗi SQL: " + err.message));
        }

        if (result.affectedRows === 0) {
          return reject(new Error("Không tìm thấy hóa đơn để cập nhật!"));
        }

        resolve({ message: `Cập nhật hóa đơn ID = ${id} thành công!` });
      });
    });
  },

  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM hoadonnhap WHERE MaHoaDonNhap = ?", [id], (err, result) => {
        if (err) reject(err);
        if (result.affectedRows === 0) {
          return reject(new Error("Không tìm thấy hóa đơn để xóa!"));
        }
        resolve({ message: `Xóa hóa đơn ID = ${id} thành công!` });
      });
    });
  }
};

module.exports = HoaDonNhap;