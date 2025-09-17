var express = require('express');
var router = express.Router();
const sanphamController = require('../controllers/sanpham.controller');

// Lấy tất cả sản phẩm
router.get('/', sanphamController.getAll);

// Lấy sản phẩm theo ID
router.get('/:id', sanphamController.getById);

// Thêm sản phẩm mới
router.post('/', sanphamController.insert);

// Cập nhật sản phẩm theo ID
router.put('/:id', sanphamController.update);

// Xóa sản phẩm theo ID
router.delete('/:id', sanphamController.delete);

module.exports = router;
