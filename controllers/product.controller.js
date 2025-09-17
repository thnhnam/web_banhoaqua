const Product = require('../models/product.model');

module.exports = {
  // Lấy tất cả sản phẩm
  getAllProducts: async (req, res) => {
    try {
      const products = await Product.getAllProducts();
      const minMaxPrices = await Product.getMinMaxPrices();

      const result = products.map(product => {
        const minMax = minMaxPrices.find(p => p.MaSanPham === product.MaSanPham);
        return {
          ...product,
          GiaMin: minMax ? minMax.GiaMin : null,
          GiaMax: minMax ? minMax.GiaMax : null,
        };
      });

      res.json(result);
    } catch (error) {
      console.error('Error in getAllProducts:', error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Lấy chi tiết sản phẩm theo ID
  getProductDetails: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const product = await Product.getProductDetails(id);
      if (!product.length) {
        return res.status(404).json({ error: "Không tìm thấy sản phẩm!" });
      }

      const minMaxPrices = await Product.getMinMaxPrices();
      const minMax = minMaxPrices.find(p => p.MaSanPham === id);

      const result = product.map(item => ({
        ...item,
        GiaMin: minMax ? minMax.GiaMin : null,
        GiaMax: minMax ? minMax.GiaMax : null,
      }));

      res.json(result);
    } catch (error) {
      console.error("Error in getProductDetails:", error);
      res.status(500).json({ error: "Lỗi server", message: error.message });
    }
  },

  // Trừ số lượng tồn kho khi thanh toán
  updateQuantity: async (req, res) => {
    try {
      const cartItems = req.body.cart;
      if (!Array.isArray(cartItems) || cartItems.length === 0) {
        return res.status(400).json({ error: "Giỏ hàng không hợp lệ!" });
      }

      await Product.updateQuantityAfterPayment(cartItems);
      res.json({ message: "Cập nhật số lượng thành công!" });
    } catch (error) {
      console.error("Error in updateQuantity:", error);
      res.status(400).json({ error: "Không thể cập nhật tồn kho", message: error.message });
    }
  }
};
