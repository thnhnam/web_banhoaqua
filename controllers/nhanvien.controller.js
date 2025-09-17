const jwt = require("jsonwebtoken");
const NhanVien = require("../models/nhanvien.model");

const SECRET_KEY = "@ABCDEFGH";

module.exports = {
  getAll: async (req, res) => {
    try {
      const nhanviens = await NhanVien.getAll();
      res.json(nhanviens);
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  register: async (req, res) => {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({ message: "Thiếu thông tin đăng ký!" });
    }

    try {
      await NhanVien.insert({ username, password, role });
      res.status(201).json({ message: "Đăng ký thành công" });
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },

  login: async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Thiếu thông tin đăng nhập!" });
    }

    try {
      const user = await NhanVien.getByUsername(username);

      if (!user) return res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu" });

      // Kiểm tra mật khẩu trực tiếp (không mã hóa)
      if (password !== user.matkhau) {
        return res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu" });
      }

      const token = jwt.sign({ id: user.idnhanvien, username: user.tendangnhap, role: user.chucvu }, SECRET_KEY, {
        expiresIn: "1h",
      });

      res.json({ token, role: user.chucvu });
    } catch (error) {
      res.status(500).json({ error: "Lỗi server" });
    }
  },
};
