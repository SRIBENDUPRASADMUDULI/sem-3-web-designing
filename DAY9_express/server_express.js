const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const PORT = 3000;

// home route
app.get(['/', '/home'], (req, res) => {
    fs.readFile(path.join(__dirname, 'home.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading home page');
        }
        res.send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});