const express = require('express');
const blogRoutes = require('./routes/blogRoutes');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/blogs', blogRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Blog API',
    endpoints: {
      'GET /api/blogs': 'Get all blog posts',
      'GET /api/blogs/:id': 'Get a specific blog post',
      'POST /api/blogs': 'Create a new blog post',
      'PUT /api/blogs/:id': 'Update a blog post',
      'DELETE /api/blogs/:id': 'Delete a blog post'
    }
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});