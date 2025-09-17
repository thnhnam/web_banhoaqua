var express = require('express');
var router = express.Router();

const mysql = require('mysql2')
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '2232004Nam@',
  database: 'cuahanghoaqua'
})




/* GET home page. */
router.get('/', function(req, res, next) {
  
  connection.connect()
  let khachhangs;
  connection.query('SELECT * from khachhang', (err, rows, fields) => {
    if (err) throw err
    else{
      khachhangs = rows;
      console.log(rows)
      res.json({ datas: khachhangs });
      
    }
    
  })

  connection.end()
  
});

module.exports = router;
