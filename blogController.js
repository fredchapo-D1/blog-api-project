const { blogs, generateId } = require('../model/blogModel');

// GET all blog posts
const getAllBlogs = (req, res) => {
  res.status(200).json({
    success: true,
    count: blogs.length,
    data: blogs
  });
};

// GET a single blog post by ID
const getBlogById = (req, res) => {
  const blogId = parseInt(req.params.id);
  const blog = blogs.find(b => b.id === blogId);

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: `Blog post with id ${blogId} not found`
 });
  }

  res.status(200).json({
    success: true,
    data: blog
  });
};

// POST - Create a new blog post
const createBlog = (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content || !author) {


    return res.status(400).json({
      success: false,
      message: 'Please provide title, content, and author'
    });
  }

  const newBlog = {
    id: generateId(),
    title,
    content,
    author,
    createdAt: new Date().toISOString()
  };

  blogs.push(newBlog);

  res.status(201).json({
    success: true,
    message: 'Blog post created successfully',
    data: newBlog
  });
};

// PUT - Update a blog post
const updateBlog = (req, res) => {
  const blogId = parseInt(req.params.id);
  const { title, content, author } = req.body;

  const blogIndex = blogs.findIndex(b => b.id === blogId);

  if (blogIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Blog post with id ${blogId} not found`
 });
  }

  if (title) blogs[blogIndex].title = title;
  if (content) blogs[blogIndex].content = content;
  if (author) blogs[blogIndex].author = author;

  res.status(200).json({
    success: true,
    message: 'Blog post updated successfully',
    data: blogs[blogIndex]
  });
};

// DELETE a blog post
const deleteBlog = (req, res) => {
  const blogId = parseInt(req.params.id);
  const blogIndex = blogs.findIndex(b => b.id === blogId);

  if (blogIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Blog post with id ${blogId} not found`

    });
  }

  const deletedBlog = blogs.splice(blogIndex, 1);

  res.status(200).json({
    success: true,
    message: 'Blog post deleted successfully',
    data: deletedBlog[0]
  });
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog
};