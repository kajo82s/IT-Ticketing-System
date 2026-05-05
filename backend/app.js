// Entry point for the backend application
const express = require('express');
const bodyParser = require('body-parser');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(bodyParser.json());

// Placeholder for routes
app.get('/', (req, res) => {
    res.send('Welcome to IT Ticketing System API');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});