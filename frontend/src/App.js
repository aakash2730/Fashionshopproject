import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all your components
import Navbar from './components/Navbar'; //import from task 2.6
import AddProduct from './components/AddProduct'; //add product
import UpdateProduct from './components/UpdateProduct'; //update product
import TotalsBySeason from './components/TotalsBySeason';// totals by season
import DeleteProduct from './components/DeleteProduct'; //delete product
import FilterByUnits from './components/FilterByUnits'; //filter by units
import FilterByRating from './components/FilterByRating'; //filter by rating

function App() {
  return (
    <Router>
      <div className="App" style={{ fontFamily: 'Arial' }}>
        
        {/* The Navigation Bar appears on every page */}
        <Navbar />

        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
          <h1 style={{ textAlign: 'center' }}>Fashion Shop Dashboard</h1>
          
          <Routes>
            {/* Define which component shows for which path */}
            <Route path="/" element={<h3 style={{textAlign: 'center'}}>Welcome! Select a task from the menu above.</h3>} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/update" element={<UpdateProduct />} />
            <Route path="/totals" element={<TotalsBySeason />} />
            <Route path="/delete" element={<DeleteProduct />} />
            <Route path="/filter-units" element={<FilterByUnits />} />
            <Route path="/filter-rating" element={<FilterByRating />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;