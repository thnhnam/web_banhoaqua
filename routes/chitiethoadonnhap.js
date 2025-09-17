var express = require('express');
var router = express.Router();
const chitiethoadonnhapController = require("../controllers/chitiethoadonnhap.controller");

router.get('/', chitiethoadonnhapController.getAll);
router.get('/:id', chitiethoadonnhapController.getById);
router.post('/', chitiethoadonnhapController.insert);
router.put('/:id', chitiethoadonnhapController.update);
router.delete('/:id', chitiethoadonnhapController.delete);

module.exports = router;
