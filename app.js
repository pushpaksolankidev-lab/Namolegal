const express = require('express');
const app = express();
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();


const userRoute = require('./src/routes/userRoute');
const legalRoute = require('./src/routes/legalRoute');

const multer = require("multer");
app.use(multer().any());

app.use(cors({
    origin: "*",
}));


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// app.use('/api/auth', authRoutes);
app.use('/api/user', userRoute)
app.use('/api/legal', legalRoute)
module.exports = app;