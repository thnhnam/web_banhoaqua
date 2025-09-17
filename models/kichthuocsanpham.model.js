const db = require("../common/db");

const KichThuocSanPham = {
  // Lấy tất cả kích thước sản phẩm
  getAll: async () => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT k.*, s.TenSanPham
        FROM kichthuocsanpham k
        JOIN sanpham s ON k.Masanpham = s.MaSanPham
      `;
      db.query(sql, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  // Lấy kích thước sản phẩm theo ID
  getById: async (id) => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT k.*, s.TenSanPham
        FROM kichthuocsanpham k
        JOIN sanpham s ON k.Masanpham = s.MaSanPham
        WHERE k.Makichthuoc = ?
      `;
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]); // Trả về kích thước sản phẩm đầu tiên, nếu không có thì null
      });
    });
  },

  // Thêm kích thước sản phẩm mới
  insert: async ({ Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton }) => {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO kichthuocsanpham (Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton) VALUES (?, ?, ?, ?, ?)",
        [Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton],
        (err, result) => {
          if (err) reject(err);
          resolve({ message: "Thêm kích thước sản phẩm thành công!", id: result.insertId });
        }
      );
    });
  },

  // Cập nhật kích thước sản phẩm theo ID
  update: async (id, { Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton }) => {
    return new Promise((resolve, reject) => {
      db.query(
        "UPDATE kichthuocsanpham SET Masanpham = ?, Tenkichhuoc = ?, Donvitinh = ?, Gia = ?, Soluongton = ? WHERE Makichthuoc = ?",
        [Masanpham, Tenkichhuoc, Donvitinh, Gia, Soluongton, id],
        (err, result) => {
          if (err) reject(err);
          resolve(result); // Trả về kết quả cập nhật
        }
      );
    });
  },

  // Xóa kích thước sản phẩm theo ID
  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM kichthuocsanpham WHERE Makichthuoc = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result); // Trả về kết quả xóa kích thước sản phẩm
      });
    });
  },
};

module.exports = KichThuocSanPham;
