const mysql = require('mysql2');

const db = mysql.createPool({
  connectionLimit: 10, 
  host: 'localhost',
  user: 'root',
  password: '2232004Nam@',
  database: 'cuahanghoaqua'
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Lỗi kết nối MySQL:", err);
    return;
  }
  console.log("✅ Kết nối MySQL thành công!");
  connection.release();
});

module.exports = db;
