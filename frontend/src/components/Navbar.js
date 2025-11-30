import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    // Simple inline styles for the menu
    const navStyle = {
        background: '#333',
        padding: '10px',
        marginBottom: '20px',
        textAlign: 'center'
    };
    
    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        margin: '0 15px',
        fontSize: '18px',
        fontWeight: 'bold'
    };

    return (
        <nav style={navStyle}>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/add" style={linkStyle}>Add Product</Link>
            <Link to="/update" style={linkStyle}>Update</Link>
            <Link to="/totals" style={linkStyle}>Totals</Link>
            <Link to="/delete" style={linkStyle}>Delete</Link>
            <Link to="/filter-units" style={linkStyle}>Filter Units</Link>
            <Link to="/filter-rating" style={linkStyle}>Filter Rating</Link>
        </nav>
    );
};

export default Navbar;