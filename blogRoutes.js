const express = require('express');
const router = express.Router();
const {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog
} = require('../controllers/blogController');



// GET all blogs
router.get('/', getAllBlogs);

// GET single blog by ID
router.get('/:id', getBlogById);

// POST - Create new blog
router.post('/', createBlog);

// PUT - Update blog by ID
router.put('/:id', updateBlog);

// DELETE - Remove blog by ID
router.delete('/:id', deleteBlog);

module.exports = router;