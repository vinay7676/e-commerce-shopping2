import React, { useState } from 'react';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Nav from './components/nav/Nav';
import Home from './pages/home/Home';
import Shop from './pages/shop/Shop';
import Footer from './components/footer/Footer';
import Contact from './pages/contact/Contact';
import Cart from './pages/cart/Cart';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.name === product.name);
      if (existingItem) {
        return prevCart.map(item =>
          item.name === product.name 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productName) => {
    setCart(prevCart => prevCart.filter(item => item.name !== productName));
  };

  const handleSuggestionSelect = (productName) => {
    setSelectedSuggestion(productName);
    setSearchTerm(productName);
  };

  return (
    <BrowserRouter>
      <Nav 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onSearch={setSearchTerm}
        onSuggestionSelect={handleSuggestionSelect}
      />
      <Routes>
        <Route 
          path='/' 
          element={<Home 
            addToCart={addToCart} 
            searchTerm={searchTerm}
            selectedSuggestion={selectedSuggestion}
            clearSuggestion={() => setSelectedSuggestion(null)}
          />} 
        />
        <Route path='/shop' element={<Shop addToCart={addToCart} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;