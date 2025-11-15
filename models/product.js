const mongoose = require('mongoose');


const ProductSchema = new mongoose.Schema({
name: {
type: String,
required: [true, 'Product name is required'],
trim: true,
},
sku: {
type: String,
required: [true, 'SKU is required'],
unique: true,
trim: true,
uppercase: true,
},
price: {
type: Number,
required: [true, 'Price is required'],
min: [0.01, 'Price must be greater than 0'],
},
stockQuantity: {
type: Number,
required: [true, 'Stock quantity is required'],
min: [0, 'Stock quantity cannot be negative'],
validate: {
validator: Number.isInteger,
message: 'stockQuantity must be an integer',
},
},
category: {
type: String,
enum: {
values: ['electronics', 'clothing', 'food', 'books', 'furniture', 'other'],
message: 'Category is not valid',
},
required: false,
lowercase: true,
},
}, { timestamps: true });


// Optional pre-save hook example: normalize SKU
ProductSchema.pre('save', function (next) {
if (this.sku) this.sku = this.sku.trim().toUpperCase();
next();
});


module.exports = mongoose.model('Product', ProductSchema);