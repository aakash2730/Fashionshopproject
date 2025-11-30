const mongoose = require('mongoose');

// Define the Schema
const FashionShopSchema = new mongoose.Schema({
    "Product Category": { type: String, required: true },
    "Product Name": { type: String, required: true },
    "Units Sold": { type: Number, required: true },
    "Returns": { type: Number, required: true },
    "Revenue": { type: Number, required: true },
    "Customer Rating": { type: Number, required: true },
    "Stock Level": { type: Number, required: true },
    "Season": { type: String, required: true },
    "Trend Score": { type: Number, required: true }
}, { collection: 'FashionShopData' });

// Create the Model

const FashionShopModel = mongoose.model('FashionShopData', FashionShopSchema);

// Export the Model

module.exports = FashionShopModel;