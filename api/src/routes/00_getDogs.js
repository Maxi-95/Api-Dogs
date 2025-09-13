// src/routes/dogRoutes.js

const { Router } = require("express");
const router = Router();
const {
  getDogs,
  getDogById,
  createDog,
  deleteDog,
} = require("../controllers/00_allDogController");

router.get("/", getDogs);
router.get("/:id", getDogById);
router.post("/", createDog);
router.delete("/:id", deleteDog); // Nueva ruta para eliminar un perro

module.exports = router;
