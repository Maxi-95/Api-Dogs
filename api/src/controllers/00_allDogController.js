// src/controllers/dogController.js

const Dog = require("../models/Dog");
const mongoose = require("mongoose");

// Obtener todos los perros
const getDogs = async (req, res) => {
  try {
    const dogs = await Dog.find({});
    res.status(200).json(dogs);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los perros" });
  }
};

// Obtener un perro por ID (maneja tanto ObjectId de MongoDB como ID numérico)
const getDogById = async (req, res) => {
  try {
    const { id } = req.params;
    let dog;

    // Primero, verifica si el ID es un ObjectId válido de MongoDB
    if (mongoose.Types.ObjectId.isValid(id)) {
      dog = await Dog.findById(id);
    }

    // Si no se encontró un perro o no era un ObjectId válido, busca por el 'id' numérico
    if (!dog) {
      dog = await Dog.findOne({ id: Number(id) });
    }

    if (!dog) {
      return res.status(404).json({ message: "Perro no encontrado" });
    }

    res.status(200).json(dog);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el perro" });
  }
};

// Crear un nuevo perro
const createDog = async (req, res) => {
  try {
    const newDog = new Dog(req.body);
    await newDog.save();
    res.status(201).json(newDog);
  } catch (error) {
    res.status(500).json({ message: "Error al crear el perro" });
  }
};
const deleteDog = async (req, res) => {
  try {
    const { id } = req.params;
    let deletedDog;

    // Primero, intenta eliminar por _id de MongoDB
    if (mongoose.Types.ObjectId.isValid(id)) {
      deletedDog = await Dog.findByIdAndDelete(id);
    }

    // Si no se eliminó nada, intenta eliminar por el id numérico
    if (!deletedDog) {
      deletedDog = await Dog.findOneAndDelete({ id: Number(id) });
    }

    if (!deletedDog) {
      return res
        .status(404)
        .json({ message: "Perro no encontrado para eliminar" });
    }

    res.status(200).json({ message: "Perro eliminado con éxito", deletedDog });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el perro" });
  }
};

module.exports = {
  getDogs,
  getDogById,
  createDog,
  deleteDog,
};
