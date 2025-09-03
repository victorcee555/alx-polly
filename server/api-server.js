const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage for items (in a real app, you'd use a database)
let items = [
  {
    id: '1',
    name: 'Sample Item 1',
    description: 'This is a sample item from Express server',
    createdAt: new Date()
  }
];

// GET /items - Retrieve all items
app.get('/items', (req, res) => {
  try {
    res.json({
      success: true,
      data: items,
      count: items.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch items'
    });
  }
});

// POST /items - Create a new item
app.post('/items', (req, res) => {
  try {
    const { name, description } = req.body;
    
    // Basic validation
    if (!name || !description) {
      return res.status(400).json({
        success: false,
        error: 'Name and description are required'
      });
    }

    const newItem = {
      id: Date.now().toString(),
      name,
      description,
      createdAt: new Date()
    };

    items.push(newItem);

    res.status(201).json({
      success: true,
      data: newItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create item'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express API server running on port ${PORT}`);
  console.log(`GET /items - Retrieve all items`);
  console.log(`POST /items - Create a new item`);
  console.log(`GET /health - Health check`);
});

module.exports = app;
