const express = require('express');
const cors = require('cors');
const mongoose = require('./db');
require('dotenv').config();

const Song = require('./models/songs');

const app = express();

app.use(cors({
    origin: 'http://localhost:3000'
}));

app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(process.env.PORT || 5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error);
    });

// GET: Retrieve all songs or filter by genre
app.get('/api/songs', async (req, res) => {
    try {
        let query = {};

        if (req.query.genre) {
            query.genre = req.query.genre;
        }

        const songs = await Song.find(query);

        res.json(songs);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// POST: Add a new song
app.post('/api/songs', async (req, res) => {
    try {
        const song = new Song(req.body);

        await song.save();

        res.status(201).json(song);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});