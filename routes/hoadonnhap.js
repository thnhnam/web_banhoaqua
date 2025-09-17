const express = require("express");
const router = express.Router();
const hoadonnhapController = require("../controllers/hoadonnhap.controller");

// Lấy tất cả hóa đơn nhập
router.get("/", hoadonnhapController.getAll);

// Lấy thông tin hóa đơn nhập theo ID
router.get("/:id", hoadonnhapController.getById);

// Thêm mới một hóa đơn nhập
router.post("/", hoadonnhapController.insert);

// Cập nhật thông tin hóa đơn nhập theo ID
router.put("/:id", hoadonnhapController.update);

// Xóa hóa đơn nhập theo ID
router.delete("/:id", hoadonnhapController.delete);

module.exports = router;