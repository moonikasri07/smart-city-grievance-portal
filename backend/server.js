const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const complaintsRoutes = require('./routes/complaints');

dotenv.config();

const app = express();
const initialPort = Number.isInteger(parseInt(process.env.PORT, 10))
  ? parseInt(process.env.PORT, 10)
  : 5000;
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  console.error('Missing MONGO_URI environment variable. Create a .env file with MONGO_URI set to your MongoDB connection string.');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', complaintsRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Smart City Authentication API is running.' });
});

mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Connected to MongoDB');

    const startServer = (portToTry, retries = 10) => {
      console.log(`Attempting to start backend on port ${portToTry}...`);

      const server = app.listen(portToTry, () => {
        console.log(`Backend server listening on http://localhost:${portToTry}`);
      });

      server.on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
          if (retries <= 0) {
            console.error(`No available port found starting from ${initialPort}.`);
            process.exit(1);
          }
          const nextPort = portToTry + 1;
          console.warn(`Port ${portToTry} is in use. Trying ${nextPort}...`);
          startServer(nextPort, retries - 1);
        } else {
          console.error('Server startup failed:', error);
          process.exit(1);
        }
      });
    };

    startServer(initialPort);
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
