const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

async function connectDB() {
  try {
    await mongoose.connect('mongodb+srv://shivam2177:shivam2177@cluster0.hqhwvuu.mongodb.net/');
    console.log('MongoDB connected');
  } catch (err) {
    console.log(err);
  }
}

connectDB();

app.use('/api/users', require('./backend/routes/users'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


