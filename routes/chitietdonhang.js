var express = require('express');
var router = express.Router();
const chitietdonhangController = require('../controllers/chitietdonhang.controller');

// Lấy tất cả chi tiết đơn hàng
router.get('/', chitietdonhangController.getAll);

// Lấy chi tiết đơn hàng theo ID
router.get('/:id', chitietdonhangController.getById);

// Thêm chi tiết đơn hàng mới
router.post('/', chitietdonhangController.insert);

// Cập nhật chi tiết đơn hàng theo ID
router.put('/:id', chitietdonhangController.update);

// Xóa chi tiết đơn hàng theo ID
router.delete('/:id', chitietdonhangController.delete);

module.exports = router;
