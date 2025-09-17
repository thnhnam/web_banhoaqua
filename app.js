var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var indexRouter = require('./routes/index.js');
var usersRouter = require('./routes/users.js');
var sanphamRouter = require('./routes/sanpham.js');
var khachhangRouter = require('./routes/khachhang.js');
var nhacungcapRouter = require('./routes/nhacungcap.js');
var hoadonnhapRouter = require('./routes/hoadonnhap.js'); 
var donhangRouter = require('./routes/donhang.js'); 
var chitiethoadonnhapRouter = require('./routes/chitiethoadonnhap.js'); 
var chitietdonhangRouter = require('./routes/chitietdonhang.js');
var nhanvienRouter = require('./routes/nhanvien.js')
var kichthuocsanphamRouter = require('./routes/kichthuocsanpham.js')
var productRoutes = require('./routes/product.js');


var app = express();

app.set('view engine', 'ejs'); // ✅ Cấu hình EJS làm view engine
app.set('views', path.join(__dirname, 'views')); // ✅ Xác định thư mục chứa views

app.use(cors()); // Hỗ trợ CORS

// ✅ Quan trọng: Phải đặt middleware này trước routes
app.use(express.json());  // Hỗ trợ JSON từ Postman
app.use(express.urlencoded({ extended: true }));  // Hỗ trợ form data
app.use(logger('dev'));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/sanpham', sanphamRouter);
app.use('/khachhang', khachhangRouter);
app.use('/nhacungcap', nhacungcapRouter);
app.use('/hoadonnhap', hoadonnhapRouter); 
app.use('/donhang', donhangRouter); 
app.use('/chitiethoadonnhap', chitiethoadonnhapRouter); 
app.use('/chitietdonhang', chitietdonhangRouter);
app.use('/nhanvien', nhanvienRouter);
app.use('/kichthuocsanpham',kichthuocsanphamRouter);
app.use('/products', productRoutes);

// Xử lý lỗi 404
app.use((req, res, next) => {
  next(createError(404));
});

// Xử lý lỗi chung
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error'); // ✅ Đảm bảo file views/error.ejs tồn tại
});

const port = 5000;
app.listen(port, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${port}`);
});

module.exports = app;
