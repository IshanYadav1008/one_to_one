const express = require('express');
const app     = express();
const db      = require('./db')
const PORT    = process.env.PORT || 3000

const bodyParser = require('body-parser');
app.use(bodyParser.json());  // req.body

const userRoutes    = require('./routes/userRoutes');
app.use('/', userRoutes);

const profileRoutes = require('./routes/profileRoutes');
app.use('/', profileRoutes);

app.listen(3000, () => {
    console.log('Listening on port 3000');
})