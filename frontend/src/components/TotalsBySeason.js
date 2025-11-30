import React, { useState } from 'react';
import axios from 'axios';

const TotalsBySeason = () => {
    // State for input and result
    const [season, setSeason] = useState('');
    const [totals, setTotals] = useState(null);

    // Handle Search
    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            // GET request to the backend
            const response = await axios.get(`http://localhost:5000/api/totals/${season}`);
            setTotals(response.data.data); // Store the result data
        } catch (error) {
            console.error("Error fetching totals:", error);
            setTotals(null); // Clear previous results on error
            alert('No data found for this season (Check case sensitivity: e.g. "Winter")');
        }
    };

    return (
        <div style={{ padding: '20px', borderTop: '2px solid #ccc', marginTop: '20px' }}>
            <h2>Task 2.3: View Totals by Season</h2>
            
            <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
                <label><strong>Enter Season: </strong></label>
                <input 
                    type="text" 
                    value={season} 
                    onChange={(e) => setSeason(e.target.value)} 
                    placeholder="e.g. Winter, Summer"
                    required 
                    style={{ marginLeft: '10px', marginRight: '10px' }}
                />
                <button type="submit" style={{ padding: '5px 15px', background: 'purple', color: 'white' }}>
                    Get Totals
                </button>
            </form>

            {/* Display Results Table if data exists */}
            {totals && (
                <div style={{ marginTop: '10px', padding: '10px', background: '#f0f0f0' }}>
                    <h3>Results for {season}:</h3>
                    <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%', background: 'white' }}>
                        <thead>
                            <tr style={{ background: '#ddd' }}>
                                <th>Total Units Sold</th>
                                <th>Total Returns</th>
                                <th>Total Revenue</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{totals.totalUnitsSold}</td>
                                <td>{totals.totalReturns}</td>
                                <td>${totals.totalRevenue}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TotalsBySeason;