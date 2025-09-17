const db = require("../common/db");

const Product = {
  // Lấy tất cả sản phẩm với thông tin kích thước
  getAllProducts: async () => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          sp.MaSanPham, 
          sp.TenSanPham,
          sp.Xuatsu, 
          sp.URN, 
          ks.MaKichThuoc,
          ks.Tenkichhuoc,
          ks.Gia AS GiaKichThuoc,
          ks.Soluongton
        FROM sanpham sp
        JOIN kichthuocsanpham ks ON sp.MaSanPham = ks.Masanpham
      `;
      db.query(sql, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getMinMaxPrices: async () => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          sp.MaSanPham, 
          MIN(ks.Gia) AS GiaMin, 
          MAX(ks.Gia) AS GiaMax
        FROM sanpham sp
        JOIN kichthuocsanpham ks ON sp.MaSanPham = ks.Masanpham
        GROUP BY sp.MaSanPham
      `;
      db.query(sql, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },

  getProductDetails: async (id) => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          sp.MaSanPham, 
          sp.TenSanPham, 
          sp.Xuatsu, 
          sp.URN, 
          ks.MaKichThuoc, 
          ks.Tenkichhuoc, 
          ks.Donvitinh, 
          ks.Gia, 
          ks.Soluongton
        FROM sanpham sp
        JOIN kichthuocsanpham ks ON sp.MaSanPham = ks.Masanpham
        WHERE sp.MaSanPham = ?
      `;
      db.query(sql, [id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  },

  updateQuantityAfterPayment: async (cartItems) => {
    return new Promise((resolve, reject) => {
      // Lấy connection từ pool
      db.getConnection((err, connection) => {
        if (err) return reject(err);
  
        connection.beginTransaction(err => {
          if (err) {
            connection.release();
            return reject(err);
          }
  
          const updates = cartItems.map(item => {
            return new Promise((res, rej) => {
              const sql = `
                UPDATE kichthuocsanpham 
                SET Soluongton = Soluongton - ? 
                WHERE Masanpham = ? AND MaKichThuoc = ? AND Soluongton >= ?
              `;
              connection.query(sql, [item.quantity, item.id, item.sizeId, item.quantity], (err, result) => {
                if (err) return rej(err);
                if (result.affectedRows === 0) {
                  return rej(new Error(`Sản phẩm ${item.id}, kích thước ${item.sizeId} không đủ hàng.`));
                }
                res(result);
              });
            });
          });
  
          Promise.all(updates)
            .then(results => {
              connection.commit(err => {
                if (err) {
                  return connection.rollback(() => {
                    connection.release();
                    reject(err);
                  });
                }
                connection.release();
                resolve(results);
              });
            })
            .catch(err => {
              connection.rollback(() => {
                connection.release();
                reject(err);
              });
            });
        });
      });
    });
  }
  
};

module.exports = Product;
