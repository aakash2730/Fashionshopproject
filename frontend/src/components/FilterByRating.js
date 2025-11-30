import React, { useState } from 'react';
import axios from 'axios';

const FilterByRating = () => {
    // State for inputs and results
    const [season, setSeason] = useState('');
    const [minRating, setMinRating] = useState('');
    const [results, setResults] = useState([]);

    const handleFilter = async (e) => {
        e.preventDefault();
        try {
            // GET request to the rating endpoint (Task 1.10)
            const response = await axios.get(`http://localhost:5000/api/rating/${season}/${minRating}`);
            setResults(response.data); // Store the matching products
        } catch (error) {
            console.error("Error filtering by rating:", error);
            setResults([]); // Clear results on error
            alert('No products found with this rating.');
        }
    };

    return (
        <div style={{ padding: '20px', borderTop: '2px solid #ccc', marginTop: '20px', marginBottom: '50px' }}>
            <h2>Task 2.6: Filter by Customer Rating</h2>
            <p>Find products in a Season with a Customer Rating higher than a specific value.</p>
            
            <form onSubmit={handleFilter} style={{ marginBottom: '20px' }}>
                <label><strong>Season: </strong></label>
                <input 
                    type="text" 
                    value={season} 
                    onChange={(e) => setSeason(e.target.value)} 
                    placeholder="e.g. Winter"
                    required 
                    style={{ marginLeft: '5px', marginRight: '15px' }}
                />

                <label><strong>Min Rating (0-5): </strong></label>
                <input 
                    type="number" 
                    step="0.1" // Allows decimals like 4.5
                    min="0"
                    max="5"
                    value={minRating} 
                    onChange={(e) => setMinRating(e.target.value)} 
                    placeholder="e.g. 4.0"
                    required 
                    style={{ marginLeft: '5px', marginRight: '15px' }}
                />

                <button type="submit" style={{ padding: '5px 15px', background: 'teal', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Find Top Rated
                </button>
            </form>

            {/* Display Results Table */}
            {results.length > 0 && (
                <div style={{ background: '#e0ffff', padding: '10px' }}>
                    <h3>Top Rated Results:</h3>
                    <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%', background: 'white' }}>
                        <thead>
                            <tr style={{ background: '#b0e0e6' }}>
                                <th>Product Name</th>
                                <th>Rating</th>
                                <th>Category</th>
                                <th>Price (Revenue)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((item) => (
                                <tr key={item._id}>
                                    <td>{item["Product Name"]}</td>
                                    <td><strong>{item["Customer Rating"]}</strong></td>
                                    <td>{item["Product Category"]}</td>
                                    <td>${item["Revenue"]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default FilterByRating;