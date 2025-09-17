var express = require('express');
var router = express.Router();
const kichthuocController = require('../controllers/kichthuocsanpham.controller');

// Lấy tất cả kích thước sản phẩm
router.get('/', kichthuocController.getAll);

// Lấy kích thước theo ID
router.get('/:id', kichthuocController.getById);

// Thêm kích thước mới
router.post('/', kichthuocController.insert);

// Cập nhật kích thước theo ID
router.put('/:id', kichthuocController.update);

// Xóa kích thước theo ID
router.delete('/:id', kichthuocController.delete);

module.exports = router;
