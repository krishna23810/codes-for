const express = require('express');
const app = express();
const connectDB = require('./config/DbConnect');
require('dotenv').config();
const userRoutes = require('./routes/userRoutes');
const token = require('./routes/token');
app.use(express.json());
connectDB();
app.use('/users', userRoutes);
app.use('/token', token);
app.get('/', (req, res) => {
    res.send('Hello, World!');
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});
