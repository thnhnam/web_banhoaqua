const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// Lấy tất cả sản phẩm
router.get('/', productController.getAllProducts);

// Lấy chi tiết sản phẩm theo ID
router.get('/:id', productController.getProductDetails);

// Cập nhật số lượng tồn kho sau thanh toán
router.post('/update-quantity', productController.updateQuantity);

module.exports = router;
