// index.js

const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(express.static('public'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/joke', async (req, res) => {
    try {
        const { firstName, lastName } = req.query;
        const apiUrl = `https://v2.jokeapi.dev/joke/Any?firstname=${firstName}&lastname=${lastName}`;
        
        const response = await axios.get(apiUrl);
        const joke = response.data;

        res.render('joke', { joke });
    } catch (error) {
        console.error('Error fetching joke:', error.message);
        res.status(500).send('Error fetching joke');
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
