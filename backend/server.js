// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const chequeRoutes = require('./routes/cheques');
const cashRoutes = require('./routes/cash');
const gptRoutes = require('./routes/gpt');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true, useUnifiedTopology: true
})
.then(() => console.log('✔️ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// API routes
app.use('/api/auth', authRoutes);     // Auth: register/login
app.use('/api/cheques', chequeRoutes); // Cheque: create, list, update
app.use('/api/cash', cashRoutes);      // Cash: create, list
app.use('/api/gpt', gptRoutes);       // GPT analysis endpoint

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
