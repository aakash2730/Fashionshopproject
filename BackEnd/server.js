const express = require('express');
const cors = require('cors');

// IMPORT 1: The Database Connection (File from Task 1.3)
const connectDB = require('./MongoDBConnect');

// IMPORT 2: The Schema Model (File from Task 1.2)
const FashionShopModel = require('./FashionSchema');

const app = express();
const PORT = 5000;

// Middleware 
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Default Route
app.get('/', (req, res) => {
    res.send("Fashion Shop REST API is running.");
});

// ---------------------------------------------------------
// TASK 1.5: POST API to Add Data
// Route: http://localhost:5000/api/addproduct
// ---------------------------------------------------------
app.post('/api/addproduct', async (req, res) => {
    try {
        // Create a new record using the data sent from the frontend (req.body)
        const newProduct = new FashionShopModel(req.body);
        
        // Save to MongoDB
        await newProduct.save();
        
        // Send success response
        res.status(200).json({ message: "Product added successfully", data: newProduct });
    } catch (error) {
        // Send error response
        res.status(500).json({ message: "Error adding product", error: error.message });
    }
});


//--------------------------
//TASK 1.6: POST API TO UPDATE DATA
//ROUTE: http://localhost:5000/api/updateproduct
//--------------------------
app.post('/api/updateproduct', async (req, res) => {
    try {
        // 1. Identify the product to update using "Product Name" from the request body
        const filter = { "Product Name": req.body["Product Name"] };
        
        // 2. The new data to save is the entire body content
        const update = req.body;

        // 3. Find the product and update it
        // { new: true } ensures we get back the updated document, not the old one
        const updatedProduct = await FashionShopModel.findOneAndUpdate(filter, update, { new: true });

        // 4. Handle case where product doesn't exist
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        // 5. Send success response
        res.status(200).json({ message: "Product updated successfully", data: updatedProduct });

    } catch (error) {
        res.status(500).json({ message: "Error updating product", error: error.message });
    }
});

//--------------------
//TASK:1.7:POST API TO DELETE DATA
//--------------------
app.post('/api/deleteproduct', async (req, res) => {
    try {
        // 1. Get the Product Name from the request body
        const productName = req.body["Product Name"];

        // 2. Find the product and delete it
        const deletedProduct = await FashionShopModel.findOneAndDelete({ "Product Name": productName });

        // 3. Handle case where product doesn't exist
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        // 4. Send success response
        res.status(200).json({ message: "Product deleted successfully", data: deletedProduct });

    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
});

//----------------
//TASK 1.8:GET API FOR TOTAL BY SEASON
//----------------
app.get('/api/totals/:season', async (req, res) => {
    try {
        // 1. Capture the season passed in the URL (e.g., "Winter")
        const season = req.params.season;

        // 2. Use MongoDB Aggregation to calculate totals
        const stats = await FashionShopModel.aggregate([
            { 
                // Step A: Filter by the requested Season
                $match: { "Season": season } 
            },
            { 
                // Step B: Group all matching records and sum the values
                $group: {
                    _id: null, // We want one total result, not groups
                    totalUnitsSold: { $sum: "$Units Sold" },
                    totalReturns: { $sum: "$Returns" },
                    totalRevenue: { $sum: "$Revenue" }
                }
            }
        ]);

        // 3. Send the result
        if (stats.length > 0) {
            res.status(200).json({ message: "Success", data: stats[0] });
        } else {
            res.status(404).json({ message: `No data found for season: ${season}` });
        }

    } catch (error) {
        res.status(500).json({ message: "Error calculating totals", error: error.message });
    }
});

//------------------
//TASK 1.9: GET API TO FILTER DATA
//------------------
app.get('/api/filter/:season/:minUnits', async (req, res) => {
    try {
        // 1. Capture inputs from the URL
        const season = req.params.season;
        const minUnits = parseInt(req.params.minUnits); // Convert string to number

        // 2. Query the database
        const products = await FashionShopModel.find({
            "Season": season,
            "Units Sold": { $gt: minUnits } // $gt means "Greater Than"
        })
        .limit(10); // Limit results to top 10

        // 3. Send the data back
        if (products.length > 0) {
            res.status(200).json(products);
        } else {
            res.status(404).json({ message: "No products found matching criteria" });
        }

    } catch (error) {
        res.status(500).json({ message: "Error filtering data", error: error.message });
    }
});

//--------------
//TASK 1.10: GET API TO AVERAGE CUSTOMER RATING
//--------------
app.get('/api/rating/:season/:minRating', async (req, res) => {
    try {
        // 1. Capture inputs
        const season = req.params.season;
        const minRating = parseFloat(req.params.minRating); // Parse as decimal (e.g. 4.5)

        // 2. Find products matching the Season and Rating condition
        // We use $gte which means "Greater Than or Equal To"
        const products = await FashionShopModel.find({
            "Season": season,
            "Customer Rating": { $gte: minRating }
        });

        // 3. Send the results
        if (products.length > 0) {
            res.status(200).json(products);
        } else {
            res.status(404).json({ message: "No products found with this rating." });
        }

    } catch (error) {
        res.status(500).json({ message: "Error fetching data", error: error.message });
    }
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});