import React, { useState } from 'react';
import axios from 'axios';

const FilterByUnits = () => {
    // State for inputs and results
    const [season, setSeason] = useState('');
    const [minUnits, setMinUnits] = useState('');
    const [results, setResults] = useState([]);

    const handleFilter = async (e) => {
        e.preventDefault();
        try {
            // GET request to the filter endpoint (Task 1.9)
            const response = await axios.get(`http://localhost:5000/api/filter/${season}/${minUnits}`);
            setResults(response.data); // Store the array of products
        } catch (error) {
            console.error("Error filtering data:", error);
            setResults([]); // Clear results if nothing found
            alert('No products found matching these criteria.');
        }
    };

    return (
        <div style={{ padding: '20px', borderTop: '2px solid #ccc', marginTop: '20px' }}>
            <h2>Task 2.5: Filter by Units Sold</h2>
            <p>Find top 10 items in a Season with sales higher than a specific value.</p>
            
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

                <label><strong>Min Units Sold: </strong></label>
                <input 
                    type="number" 
                    value={minUnits} 
                    onChange={(e) => setMinUnits(e.target.value)} 
                    placeholder="e.g. 50"
                    required 
                    style={{ marginLeft: '5px', marginRight: '15px' }}
                />

                <button type="submit" style={{ padding: '5px 15px', background: 'orange', color: 'black', border: 'none', cursor: 'pointer' }}>
                    Find Products
                </button>
            </form>

            {/* Display Results Table */}
            {results.length > 0 && (
                <div style={{ background: '#fff8dc', padding: '10px' }}>
                    <h3>Top Results:</h3>
                    <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%', background: 'white' }}>
                        <thead>
                            <tr style={{ background: '#eee' }}>
                                <th>Product Name</th>
                                <th>Units Sold</th>
                                <th>Category</th>
                                <th>Revenue</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((item) => (
                                <tr key={item._id}>
                                    <td>{item["Product Name"]}</td>
                                    <td>{item["Units Sold"]}</td>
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

export default FilterByUnits;