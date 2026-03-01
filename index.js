const express = require('express');
const app = express();
const port = 3000;

//Server static files from the "public" folder
app.use(express.static('public'));

// Define a route for the home page
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Define a route for About Us
app.get('/about', (req, res) => {
    res.send('About Us');
});

// Define a route for post
app.use(express.json()); // Middleware to parse JSON bodies

app.post('/submit', (req, res) => {
    const data = req.body;
    res.send(`Received: ${JSON.stringify(data)}`);
});

// Add middleware to log incoming requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Define a handle error
app.use((err, req, res, next) => {
    console.error(err.atack)
    res.status(500).send('Something broke!');
});

// Define a route to display a list of items
const items = ['Apple', 'Banana', 'Orange'];

app.get('/items', (req, res) => {
    res.json(items);
});

// Define handle item submissions
app.post('/items', (req, res) => {
    const newItem = req.body.item;
    items.push(newItem);
    res.json(items);
});

//Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});