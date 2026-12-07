const express = require('express');
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');

const router = express.Router();

// Display all movies
router.get('/', async (req, res) => {
    const movies = await Movie.find();
    res.json(movies);
});

// Add a movie
router.post('/', auth, async (req, res) => {
    try {
        const movie = new Movie(req.body);
        await movie.save();
        res.status(201).json(movie);
    } catch (error) {
        res.status(400).json({ message: 'Could not add movie' });
    }
});

// Update a movie
router.put('/:id', auth, async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        res.json(movie);
    } catch (error) {
        res.status(400).json({ message: 'Could not update movie' });
    }
});

// Delete a movie
router.delete('/:id', auth, async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);

        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' });
        }

        res.json({ message: 'Movie deleted' });
    } catch (error) {
        res.status(400).json({ message: 'Could not delete movie' });
    }
});

module.exports = router;