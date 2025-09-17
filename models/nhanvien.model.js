const db = require("../common/db");

const NhanVien = {
  getAll: async () => {
    return new Promise((resolve, reject) => {
      db.query("SELECT idnhanvien, tendangnhap,matkhau, chucvu FROM nhanvien", (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getByUsername: async (username) => {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM nhanvien WHERE tendangnhap = ?", [username], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  },

  insert: async ({ username, password, role }) => {
    return new Promise((resolve, reject) => {
      db.query(
        "INSERT INTO nhanvien (tendangnhap, matkhau, chucvu) VALUES (?, ?, ?)",
        [username, password, role],
        (err, result) => {
          if (err) reject(err);
          resolve({ message: "Thêm nhân viên thành công!", id: result.insertId });
        }
      );
    });
  },
};

module.exports = NhanVien;
