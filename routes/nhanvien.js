const express = require("express");
const router = express.Router();
const nhanvienController = require("../controllers/nhanvien.controller");

router.get("/", nhanvienController.getAll);
router.post("/register", nhanvienController.register);
router.post("/login", nhanvienController.login);

module.exports = router;
