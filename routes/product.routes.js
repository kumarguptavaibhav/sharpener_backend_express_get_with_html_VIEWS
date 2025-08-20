const express = require("express");
const router = express.Router();
const controller = require("../controller/product.controllers");

router.get("/", controller.allProduct);

module.exports = router;
