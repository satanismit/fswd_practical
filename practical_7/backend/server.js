const express = require('express');
const cors = require('cors');

// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to the Practical 7 API',
    endpoints: {
      '/api': 'API information',
      '/api/users': 'Get all users',
      '/api/items': 'Get all items'
    }
  });
});

// API Routes
const apiRouter = express.Router();

apiRouter.get('/', (req, res) => {
  res.json({ message: 'API is working!' });
});

// Users route
apiRouter.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'satani smit', email: '23aiml062@charusat.edu.in' },
    { id: 2, name: 'abc', email: 'abc@gmail.com' },
    
  ];
  res.json(users);
});

// Items route
apiRouter.get('/items', (req, res) => {
  const items = [
    { id: 1, name: 'Item 1', price: 19.99 },
    { id: 2, name: 'Item 2', price: 29.99 },
    { id: 3, name: 'Item 3', price: 39.99 }
  ];
  res.json(items);
});

// Use the API routes
app.use('/api', apiRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
