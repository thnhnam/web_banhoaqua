const db = require("../common/db");

const NhaCungCap = {
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM nhacungcap", (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getById: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM nhacungcap WHERE MaNhaCungCap = ?", [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  },

  insert: async (ncc) => {
    return new Promise((resolve, reject) => {
      const { TenNhaCungCap, NguoiLienHe, SoDienThoai, Email } = ncc;

      if (!TenNhaCungCap || !SoDienThoai || !Email) {
        return reject(new Error("Thiếu thông tin nhà cung cấp!"));
      }

      const sql = "INSERT INTO nhacungcap (TenNhaCungCap, NguoiLienHe, SoDienThoai, Email) VALUES (?, ?, ?, ?)";
      const values = [TenNhaCungCap, NguoiLienHe || null, SoDienThoai, Email];

      db.query(sql, values, (err, result) => {
        if (err) {
          console.error("❌ Lỗi khi thêm nhà cung cấp:", err);
          return reject(new Error("Lỗi SQL: " + err.message));
        }

        resolve({ message: "Thêm nhà cung cấp thành công!", id: result.insertId });
      });
    });
  },

  update: async (id, ncc) => {
    return new Promise((resolve, reject) => {
      const { TenNhaCungCap, NguoiLienHe, SoDienThoai, Email } = ncc;

      if (!TenNhaCungCap || !SoDienThoai || !Email) {
        return reject(new Error("Thiếu thông tin nhà cung cấp!"));
      }

      const sql = "UPDATE nhacungcap SET TenNhaCungCap = ?, NguoiLienHe = ?, SoDienThoai = ?, Email = ? WHERE MaNhaCungCap = ?";
      const values = [TenNhaCungCap, NguoiLienHe || null, SoDienThoai, Email, id];

      db.query(sql, values, (err, result) => {
        if (err) {
          console.error("❌ Lỗi khi cập nhật nhà cung cấp:", err);
          return reject(new Error("Lỗi SQL: " + err.message));
        }

        if (result.affectedRows === 0) {
          return reject(new Error("Không tìm thấy nhà cung cấp cần cập nhật!"));
        }

        resolve({ message: `Cập nhật nhà cung cấp ID = ${id} thành công!` });
      });
    });
  },

  delete: async (id) => {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM nhacungcap WHERE MaNhaCungCap = ?", [id], (err, res) => {
        if (err) reject(err);
        resolve({ message: `Xóa nhà cung cấp ID = ${id} thành công!` });
      });
    });
  }
};

module.exports = NhaCungCap;
