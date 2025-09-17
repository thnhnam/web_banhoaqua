var express = require('express');
var router = express.Router();
const nhacungcapController = require("../controllers/nhacungcap.controller");

// Lấy danh sách tất cả nhà cung cấp
router.get('/', nhacungcapController.getAll);

// Lấy thông tin nhà cung cấp theo ID
router.get('/:id', nhacungcapController.getById);

// Thêm mới một nhà cung cấp
router.post('/', nhacungcapController.insert);

// Cập nhật thông tin nhà cung cấp theo ID
router.put('/:id', nhacungcapController.update);

// Xóa nhà cung cấp theo ID
router.delete('/:id', nhacungcapController.delete);

module.exports = router;
