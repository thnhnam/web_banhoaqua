const db = require("../common/db");

const Donhang = {
  getAll: () => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT donhang.*, khachhang.TenKhachHang
        FROM donhang
        LEFT JOIN khachhang ON donhang.MaKhachHang = khachhang.MaKhachHang
      `;
      db.query(sql, (err, results) => {
        if (err) return reject(err);
        resolve(results);
      });
    });
  },

  getById: (id) => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT donhang.*, khachhang.TenKhachHang
        FROM donhang
        LEFT JOIN khachhang ON donhang.MaKhachHang = khachhang.MaKhachHang
        WHERE MaDonHang = ?
      `;
      db.query(sql, [id], (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      });
    });
  },

  insert: (data) => {
    return new Promise((resolve, reject) => {
      const { MaKhachHang, NgayDatHang, TongTien, TrangThai, PhuongThucThanhToan } = data;

      // Bước 1: Kiểm tra MaKhachHang có tồn tại không
      const checkCustomerSql = `SELECT * FROM khachhang WHERE MaKhachHang = ?`;
      db.query(checkCustomerSql, [MaKhachHang], (err, customerResults) => {
        if (err) return reject(err);

        if (customerResults.length === 0) {
          return reject(new Error("Mã khách hàng không tồn tại!"));
        }

        // Bước 2: Thêm đơn hàng nếu khách hàng hợp lệ
        const insertSql = `
          INSERT INTO donhang (MaKhachHang, NgayDatHang, TongTien, TrangThai, PhuongThucThanhToan)
          VALUES (?, ?, ?, ?, ?)
        `;

        db.query(insertSql, [
          MaKhachHang || null,
          NgayDatHang || new Date(),
          TongTien || 0,
          TrangThai || 'ChoXacNhan',
          PhuongThucThanhToan
        ], (err, result) => {
          if (err) return reject(err);
          
          // Trả về thông báo và mã đơn hàng vừa tạo
          resolve({
            message: "Thêm đơn hàng thành công!",
            insertId: result.insertId  // Trả về mã đơn hàng vừa lưu
          });
        });
      });
    });
  },

  update: (id, data) => {
    return new Promise((resolve, reject) => {
      const { MaKhachHang, NgayDatHang, TongTien, TrangThai, PhuongThucThanhToan } = data;
      const sql = `
        UPDATE donhang
        SET MaKhachHang = ?, NgayDatHang = ?, TongTien = ?, TrangThai = ?, PhuongThucThanhToan = ?
        WHERE MaDonHang = ?
      `;
      db.query(sql, [
        MaKhachHang || null,
        NgayDatHang || new Date(),
        TongTien || 0,
        TrangThai || 'ChoXacNhan',
        PhuongThucThanhToan,
        id
      ], (err, result) => {
        if (err) return reject(err);
        if (result.affectedRows === 0) return reject(new Error("Không tìm thấy đơn hàng để cập nhật."));
        resolve({ message: `Đã cập nhật đơn hàng ID = ${id}` });
      });
    });
  },

  delete: (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM donhang WHERE MaDonHang = ?", [id], (err) => {
        if (err) return reject(err);
        resolve({ message: `Đã xóa đơn hàng ID = ${id}` });
      });
    });
  },

  // Phương thức mới để lấy mã đơn hàng vừa lưu (dựa trên insertId)
  getLastInsertedOrderId: () => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT MAX(MaDonHang) AS lastId FROM donhang";
      db.query(sql, (err, result) => {
        if (err) return reject(err);
        resolve(result[0].lastId); // trả về mã đơn hàng mới nhất
      });
    });
  }
};

module.exports = Donhang;
