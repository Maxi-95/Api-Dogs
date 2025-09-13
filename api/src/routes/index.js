// src/routes/index.js

const { Router } = require("express");
const router = Router();
const dogRoutes = require("./00_getDogs");

router.use("/dogs", dogRoutes);

module.exports = router;
