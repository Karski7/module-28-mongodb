require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const seedDatabase = require('./data/seed');
const departmentsRoutes = require('./routes/departments.routes');
const employeesRoutes = require('./routes/employees.routes');
const productsRoutes = require('./routes/products.routes');
const testimonialsRoutes = require('./routes/testimonials.routes');
const concertsRoutes = require('./routes/concerts.routes');
const seatsRoutes = require('./routes/seats.routes');

const app = express();
const PORT = process.env.PORT || 8000;
let memoryServer;

const connectDatabase = async () => {
  let uri = process.env.MONGODB_URI;

  if (!uri) {
    memoryServer = await MongoMemoryServer.create({
      instance: { launchTimeout: 60000 },
    });
    uri = memoryServer.getUri('NewWaveDB');
    console.log('Using in-memory MongoDB. Set MONGODB_URI to connect MongoDB Atlas.');
  }

  await mongoose.connect(uri);
  await seedDatabase();
};

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Module 28 MongoDB API',
    endpoints: [
      '/api/departments',
      '/api/employees',
      '/api/products',
      '/api/testimonials',
      '/api/concerts',
      '/api/seats',
    ],
  });
});

app.use('/api/departments', departmentsRoutes);
app.use('/api/employees', employeesRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/testimonials', testimonialsRoutes);
app.use('/api/concerts', concertsRoutes);
app.use('/api/seats', seatsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Server error', error: error.message });
});

const start = async () => {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

start();

process.on('SIGINT', async () => {
  await mongoose.disconnect();
  if (memoryServer) await memoryServer.stop();
  process.exit(0);
});
