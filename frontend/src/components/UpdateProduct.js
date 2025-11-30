import React, { useState } from 'react';
import axios from 'axios';

const UpdateProduct = () => {
    // State to hold form data
    const [formData, setFormData] = useState({
        "Product Name": "", // This is our key to find the record
        "Product Category": "",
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
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send POST request to update endpoint
            const response = await axios.post('http://localhost:5000/api/updateproduct', formData);
            alert('Product Updated Successfully: ' + JSON.stringify(response.data.data["Product Name"]));
        } catch (error) {
            console.error("Error updating product:", error);
            if (error.response && error.response.status === 404) {
                alert('Error: Product not found. Check the name.');
            } else {
                alert('Error updating product. Check console.');
            }
        }
    };

    return (
        <div style={{ padding: '20px', borderTop: '2px solid #ccc', marginTop: '20px' }}>
            <h2>Task 2.2: Update Existing Product</h2>
            <p>Enter the <strong>Product Name</strong> of the item you want to update, then enter the new values.</p>
            
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label><strong>Product Name (To Find): </strong></label>
                    <input 
                        type="text" 
                        name="Product Name" 
                        value={formData["Product Name"]} 
                        onChange={handleChange} 
                        required 
                        placeholder="e.g. Red Scarf"
                        style={{ marginLeft: '10px', background: '#ffebcd' }} // Highlighted color
                    />
                </div>

                {/* Fields to update */}
                {Object.keys(formData).map((key) => (
                    key !== "Product Name" && (
                        <div key={key} style={{ marginBottom: '10px' }}>
                            <label>New {key}: </label>
                            <input
                                type={key === "Product Category" || key === "Season" ? "text" : "number"}
                                name={key}
                                value={formData[key]}
                                onChange={handleChange}
                                required
                                style={{ marginLeft: '10px' }}
                            />
                        </div>
                    )
                ))}
                
                <button type="submit" style={{ padding: '10px 20px', background: 'blue', color: 'white' }}>
                    Update Product
                </button>
            </form>
        </div>
    );
};

export default UpdateProduct;