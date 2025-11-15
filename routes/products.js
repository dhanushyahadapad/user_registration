const express = require('express');
const router = express.Router();
const Product = require('../models/product');


// POST /products -> Create a new product
router.post('/', async (req, res) => {
try {
const { name, sku, price, stockQuantity, category } = req.body;


// Create using Mongoose so schema validators run
const product = await Product.create({ name, sku, price, stockQuantity, category });


return res.status(201).json({ success: true, data: product });
} catch (err) {
// Duplicate key error (unique sku)
if (err.name === 'MongoServerError' && err.code === 11000) {
return res.status(409).json({ success: false, error: 'SKU already exists' });
}


// Validation errors
if (err.name === 'ValidationError') {
const errors = Object.keys(err.errors).reduce((acc, key) => {
acc[key] = err.errors[key].message;
return acc;
}, {});
return res.status(400).json({ success: false, errors });
}


// Fallback
console.error(err);
return res.status(500).json({ success: false, error: 'Internal server error' });
}
});


module.exports = router;