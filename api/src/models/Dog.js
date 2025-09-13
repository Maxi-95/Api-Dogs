const mongoose = require("mongoose");

const dogSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
    unique: true,
  },
  image: {
    url: String,
    height: Number,
    width: Number,
  },
  temperament: String,
  life_span: String,
  origin: String,
  userCreated: {
    type: Boolean,
    default: false,
  },
});

const Dog = mongoose.model("Dog", dogSchema);

module.exports = Dog;
