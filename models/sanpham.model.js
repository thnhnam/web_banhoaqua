const db = require("../common/db");

const Sanpham = {
  // Lấy tất cả sản phẩm
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM sanpham", (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  // Lấy sản phẩm theo ID
  getById: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM sanpham WHERE MaSanPham = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]); // Trả về sản phẩm đầu tiên, nếu không có thì null
      });
    });
  },

  // Thêm sản phẩm mới
  insert: async ({ TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN }) => {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO sanpham (TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN) VALUES (?, ?, ?, ?, ?)",
        [TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN],
        (err, result) => {
          if (err) reject(err);
          resolve({ message: "Thêm sản phẩm thành công!", id: result.insertId });
        }
      );
    });
  },

  // Cập nhật sản phẩm theo ID
  update: async (id, { TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN }) => {
    return new Promise((resolve, reject) => {
      db.query(
        "UPDATE sanpham SET TenSanPham = ?, MaNhaCungCap = ?, LoaiSanPham = ?, Xuatsu = ?, URN = ? WHERE MaSanPham = ?",
        [TenSanPham, MaNhaCungCap, LoaiSanPham, Xuatsu, URN, id],
        (err, result) => {
          if (err) reject(err);
          resolve(result); // Trả về kết quả cập nhật
        }
      );
    });
  },

  // Xóa sản phẩm theo ID
  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM sanpham WHERE MaSanPham = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result); // Trả về kết quả xóa sản phẩm
      });
    });
  },
};

module.exports = Sanpham;
