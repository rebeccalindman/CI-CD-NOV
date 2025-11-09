// index.js
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');

const app = express();
app.use(cors()); // allow all origins
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API root is alive!');
});

app.use('/api', apiRoutes);

module.exports = app;