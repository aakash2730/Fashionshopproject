import React, { useState } from 'react';
import axios from 'axios';

const AddProduct = () => {
    // State to hold form data for all 9 fields
    const [product, setProduct] = useState({
        "Product Category": "",
        "Product Name": "",
        "Units Sold": "",
        "Returns": "",
        "Revenue": "",
        "Customer Rating": "",
        "Stock Level": "",
        "Season": "",
        "Trend Score": ""
    });

    // Handle input changes
    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send POST request to backend
            await axios.post('http://localhost:5000/api/addproduct', product);
            alert('Product Added Successfully!');
            
            // Clear form
            setProduct({
                "Product Category": "", "Product Name": "", "Units Sold": "",
                "Returns": "", "Revenue": "", "Customer Rating": "",
                "Stock Level": "", "Season": "", "Trend Score": ""
            });
        } catch (error) {
            console.error("Error adding product:", error);
            alert('Error adding product. Check console for details.');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Task 2.1: Add New Product</h2>
            <form onSubmit={handleSubmit}>
                {/* We map through keys to create inputs dynamically to save space */}
                {Object.keys(product).map((key) => (
                    <div key={key} style={{ marginBottom: '10px' }}>
                        <label>{key}: </label>
                        <input
                            type={key === "Product Name" || key === "Product Category" || key === "Season" ? "text" : "number"}
                            name={key}
                            value={product[key]}
                            onChange={handleChange}
                            required
                            style={{ marginLeft: '10px' }}
                        />
                    </div>
                ))}
                <button type="submit" style={{ padding: '10px 20px', background: 'green', color: 'white' }}>
                    Add Product
                </button>
            </form>
        </div>
    );
};

export default AddProduct;