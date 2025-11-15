require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const helmet = require('helmet');


const productsRouter = require('./routes/products');


const app = express();
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());


// Routes
app.use('/products', productsRouter);


// Healthcheck
app.get('/', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));


// Error handler (catch-all)
app.use((err, req, res, next) => {
console.error('Unhandled error:', err);
res.status(500).json({ success: false, error: 'Internal server error' });
});


// Connect to MongoDB and start server
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/store_inventory';


mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
console.log('Connected to MongoDB');
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
})
.catch(err => {
console.error('Failed to connect to MongoDB', err);
process.exit(1);
});