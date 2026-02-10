const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  species: { type: String, required: true },
  breed: { type: String, required: true },
  condition: { type: String },
  age: { type: String },
  description: { type: String },
  contact: { type: String },
  district: { type: String, required: true }, 
  town: { type: String, required: true },     
  image: { type: String },
  postedBy: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Animal', animalSchema);