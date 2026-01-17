const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.static('public'));

// Login Page
app.get('/', (req, res) => {
    res.render('login');
});

// Dashboard Page Route
app.get('/dashboard', (req, res) => {
    res.render('dashboard');
});

// 1. Add Category Route
app.get('/add-category', (req, res) => {
    res.render('add-category');
});

// 2. Add Sub Category Route
app.get('/add-sub-category', (req, res) => {
    res.render('add-sub-category');
});

// 3. Add Product Route
app.get('/add-product', (req, res) => {
    res.render('add-product');
});

// app.listen(3000, () => console.log('Server running on http://localhost:3000'));
const PORT = 4000; // 3000 ko badal kar 4000 kar dein
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));