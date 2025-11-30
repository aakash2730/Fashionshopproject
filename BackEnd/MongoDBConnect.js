//MongoDBConnect.js


const mongoose = require('mongoose'); // Load mongoose 

const FashionShopModel = require('./FashionSchema');  //import the schema file 

const MONGO_URI = 'mongodb://localhost:27017/FashionShopDB'; // MongoDB address


//connect to mongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected Successfully');
    } catch (err) {
        console.error('Connection error:', err);
        process.exit(1); // Stop the app if database fails
    }
};

// Export the function
module.exports = connectDB;