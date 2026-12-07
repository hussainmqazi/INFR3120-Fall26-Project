const mongoose = require('mongoose');

// Store movie information
const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    genre: { type: String, required: true },
    year: { type: Number, required: true },
    status: { type: String, required: true }
});

module.exports = mongoose.model('Movie', movieSchema);