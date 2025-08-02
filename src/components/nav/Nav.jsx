import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { BsCartPlus } from "react-icons/bs";
import './Nav.css';
import { Link } from 'react-router-dom';

function Nav({ cartCount, onSearch, onSuggestionSelect }) {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const allProducts = [
    "Mobile", "Charger", "Laptop", "TV", "Speaker",
    "Bat", "Ball", "Football", "Tennis Racket", "Hockey Stick",
    "Mixer", "Oven", "Cooker", "Fridge", "Kettle",
    "Jeans", "Shoes", "Purse", "Jacket", "Hoodie",
    "arihant book", "SSC Book", "Geometry Set", "Pen Set", "Color Set"
  ];

  const suggestions = inputValue 
    ? allProducts.filter(product => 
        product.toLowerCase().includes(inputValue.toLowerCase()))
    : [];

  const handleSuggestionClick = (product) => {
    setInputValue(product);
    onSuggestionSelect(product);
    setShowSuggestions(false);
    onSearch(product);
  };

  return (
    <>
      <div className="navbar">
        <div className="logo">
          <Link to="/">Shop-V</Link>
        </div>

        <div className="search">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search items..."
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setShowSuggestions(true);
                onSearch(e.target.value);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
            <FaSearch className="search-icon" />
            
            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions">
                {suggestions.map((product, index) => (
                  <div
                    key={index}
                    className="suggestion"
                    onClick={() => handleSuggestionClick(product)}
                  >
                    {product}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="cart">
          <Link to="/cart">
            <BsCartPlus />
            <span>{cartCount}</span>
          </Link>
        </div>
      </div>

      <div className="navbar2">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/cart">Cart ({cartCount})</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </div>
    </>
  );
}

export default Nav;