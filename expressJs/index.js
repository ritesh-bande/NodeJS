const express = require('express');
const app = express();
const PORT = 8000;

// Middleware to parse incoming JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
  res.send('Home Page');
});

// Contact route
app.get('/contact', (req, res) => {
  res.send('Contact Us Page');
});

// Signup GET route
app.get('/signup', (req, res) => {
  res.send('Signup Page - Please fill out the registration form.');
});

// Signup POST route
app.post('/signup', (req, res) => {
  res.status(201).send('Signup Successful - Account created!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
