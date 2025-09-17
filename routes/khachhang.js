var express = require('express');
var router = express.Router();
const khachhangController = require('../controllers/khachhang.controller');

// Lấy tất cả khách hàng
router.get('/', khachhangController.getAll);

// Lấy khách hàng theo ID
router.get('/:id', khachhangController.getById);

// Thêm khách hàng mới
router.post('/', khachhangController.insert);

// Cập nhật khách hàng theo ID
router.put('/:id', khachhangController.update);

// Xóa khách hàng theo ID
router.delete('/:id', khachhangController.delete);
// ✅ Thêm route cộng điểm
router.put("/congdiem/:id", khachhangController.congDiem);


module.exports = router;