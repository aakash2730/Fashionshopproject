import React, { useState } from 'react';
import axios from 'axios';

const DeleteProduct = () => {
    const [productName, setProductName] = useState('');

    const handleDelete = async (e) => {
        e.preventDefault();
        
        // Confirmation dialog to prevent accidental deletes
        if (!window.confirm(`Are you sure you want to delete "${productName}"?`)) {
            return;
        }

        try {
            // Send POST request to delete endpoint
            const response = await axios.post('http://localhost:5000/api/deleteproduct', {
                "Product Name": productName
            });
            alert(response.data.message); // Show success message
            setProductName(''); // Clear input
        } catch (error) {
            console.error("Error deleting product:", error);
            if (error.response && error.response.status === 404) {
                alert('Error: Product not found.');
            } else {
                alert('Error deleting product. Check console.');
            }
        }
    };

    return (
        <div style={{ padding: '20px', borderTop: '2px solid #ccc', marginTop: '20px', backgroundColor: '#fff0f0' }}>
            <h2>Task 2.4: Delete Product</h2>
            <p style={{ color: 'red' }}>Warning: This action cannot be undone.</p>
            
            <form onSubmit={handleDelete}>
                <label><strong>Product Name to Delete: </strong></label>
                <input 
                    type="text" 
                    value={productName} 
                    onChange={(e) => setProductName(e.target.value)} 
                    placeholder="e.g. Red Scarf"
                    required 
                    style={{ marginLeft: '10px', marginRight: '10px' }}
                />
                <button type="submit" style={{ padding: '5px 15px', background: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Delete Record
                </button>
            </form>
        </div>
    );
};

export default DeleteProduct;