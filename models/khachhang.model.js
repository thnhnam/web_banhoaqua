const db = require("../common/db");

const Khachhang = {
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM khachhang", (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  },

  getById: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM khachhang WHERE MaKhachHang = ?", [id], (err, result) => {
        if (err) return reject(err);
        resolve(result[0]);
      });
    });
  },

  insert: async (khachhang) => {
    return new Promise((resolve, reject) => {
      const { TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem } = khachhang;

      if (!TenKhachHang || !Email || !SoDienThoai || !DiaChi) {
        return reject(new Error("Thiếu thông tin khách hàng!"));
      }

      const sql = `
        INSERT INTO khachhang (TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem)
        VALUES (?, ?, ?, ?, ?)
      `;
      const values = [TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem || 0];

      db.query(sql, values, (err, result) => {
        if (err) return reject(new Error("Lỗi SQL: " + err.message));
        resolve({
          message: "Thêm khách hàng thành công!",
          id: result.insertId,
        });
      });
    });
  },

  update: async (id, khachhang) => {
    return new Promise((resolve, reject) => {
      const { TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem } = khachhang;

      if (!TenKhachHang || !Email || !SoDienThoai || !DiaChi) {
        return reject(new Error("Thiếu thông tin khách hàng!"));
      }

      const sql = `
        UPDATE khachhang
        SET TenKhachHang = ?, Email = ?, SoDienThoai = ?, DiaChi = ?, TichDiem = ?
        WHERE MaKhachHang = ?
      `;
      const values = [TenKhachHang, Email, SoDienThoai, DiaChi, TichDiem || 0, id];

      db.query(sql, values, (err, result) => {
        if (err) return reject(new Error("Lỗi SQL: " + err.message));
        if (result.affectedRows === 0) {
          return reject(new Error("Không tìm thấy khách hàng để cập nhật!"));
        }
        resolve({ message: `Cập nhật khách hàng ID = ${id} thành công!` });
      });
    });
  },

  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM khachhang WHERE MaKhachHang = ?", [id], (err, result) => {
        if (err) return reject(new Error("Lỗi SQL: " + err.message));
        if (result.affectedRows === 0) {
          return reject(new Error("Không tìm thấy khách hàng để xóa!"));
        }
        resolve({ message: `Xóa khách hàng ID = ${id} thành công!` });
      });
    });
  },
  incrementTichDiem: async (id) => {
    return new Promise((resolve, reject) => {
      db.query(
        "UPDATE khachhang SET TichDiem = TichDiem + 1 WHERE MaKhachHang = ?",
        [id],
        (err, result) => {
          if (err) return reject(new Error("Lỗi khi cộng điểm tích lũy: " + err.message));
          resolve(result);
        }
      );
    });
  }
  
};

module.exports = Khachhang;
