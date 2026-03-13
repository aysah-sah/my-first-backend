const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('My Backend is Alive!');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${3000}`);
});