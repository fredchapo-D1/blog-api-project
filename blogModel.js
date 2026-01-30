// This is where we store all our blog posts
// Think of this as a simple database (stored in memory)

let blogs = [
    {
      id: 1,
      title: 'Welcome to My Blog API',
      content: 'This is my first blog post created for my Axia Backend Exam. I am learning how to build REST APIs with Node.js and Express!',
      author: 'Ononuju fred Chinonso',
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Learning Backend Development',
      content: 'Today I learned about CRUD operations - Create, Read, Update, and Delete. These are the basic operations every API should have.',
      author: 'Ononuju fred chinonso',
      createdAt: new Date().toISOString()
    }
  ];
  
  // This keeps track of the next ID number to use
  // Since we have blog 1 and blog 2, the next one will be 3
  let nextId = 3;
  
  // This function creates a new unique ID for each new blog post
  const generateId = () => {
    return nextId++;
  };
  
  // Export these so other files can use them
  module.exports = {
    blogs,
    generateId
  };