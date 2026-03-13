const express = require('express');
const app = express();
const PORT = 3000;

// The "Home" Route
app.get('/', (req, res) => {
    console.log("Someone just visited the home page!");
    res.send('My Backend is Alive and Staying Awake!');
});

// The "About" Route
app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

// This part keeps the server from "Exiting"
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log("Press Ctrl+C to stop the server");
});