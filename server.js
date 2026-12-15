const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/taskmanager';
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is required. Add it to your environment or .env file.');
}

app.use(cors(CLIENT_ORIGIN ? { origin: CLIENT_ORIGIN } : {}));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', require('./Backend/Routes/auth'));
app.use('/api/tasks', require('./Backend/Routes/tasks'));

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Database connected');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

startServer();
