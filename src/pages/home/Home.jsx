import React, { useState, useEffect } from 'react';
import './Home.css';

import electronics from '../../assets/electronics.jpg';
import fashion from '../../assets/fashion.jpg';
import kitchen from '../../assets/kitchen.jpg';
import sports from '../../assets/sports.jpg';
import books from '../../assets/books.jpg';
import bg from '../../assets/bg0.gif';

import mobile from '../../assets/mobile.jpg';
import charger from '../../assets/charger.jpg';
import laptop from '../../assets/laptop.jpg';
import tv from '../../assets/tv.jpg';
import speaker from '../../assets/speaker.jpg';
import bat from '../../assets/bat.jpg';
import ball from '../../assets/ball.jpg';
import football from '../../assets/football.jpg';
import tennis from '../../assets/tennis.jpg';
import hockey from '../../assets/hockey.jpg';
import mixer from '../../assets/mixer.jpg';
import oven from '../../assets/oven.jpg';
import cooker from '../../assets/cooker.jpg';
import fridge from '../../assets/fridge.jpg';
import kettle from '../../assets/kettle.jpg';
import jeans from '../../assets/jeans.jpg';
import shoes from '../../assets/shoes.jpg';
import purse from '../../assets/purse.jpg';
import jacket from '../../assets/jacket.jpg';
import hoodie from '../../assets/hoodie.jpg';
import ssc from '../../assets/ssc.jpg';
import geometry from '../../assets/geometry.jpg';
import pen from '../../assets/pen.jpg';
import colors from '../../assets/colors.jpg';
import arihant from '../../assets/arihant.jpg';

function Home({ addToCart, searchTerm, selectedSuggestion, clearSuggestion }) {
  const [selectedCategory, setSelectedCategory] = useState('Electronics');

  const items = [
    { name: "Mobile", image: mobile, price: "₹15,000", discount: "10% Off", rating: "4.5★", category: "Electronics" },
    { name: "Charger", image: charger, price: "₹799", discount: "15% Off", rating: "4.2★", category: "Electronics" },
    { name: "Laptop", image: laptop, price: "₹55,000", discount: "12% Off", rating: "4.7★", category: "Electronics" },
    { name: "TV", image: tv, price: "₹25,000", discount: "20% Off", rating: "4.3★", category: "Electronics" },
    { name: "Speaker", image: speaker, price: "₹1,999", discount: "25% Off", rating: "4.6★", category: "Electronics" },

    { name: "Bat", image: bat, price: "₹999", discount: "10% Off", rating: "4.1★", category: "Sports" },
    { name: "Ball", image: ball, price: "₹199", discount: "5% Off", rating: "4.0★", category: "Sports" },
    { name: "Football", image: football, price: "₹599", discount: "20% Off", rating: "4.4★", category: "Sports" },
    { name: "Tennis Racket", image: tennis, price: "₹899", discount: "15% Off", rating: "4.2★", category: "Sports" },
    { name: "Hockey Stick", image: hockey, price: "₹1,199", discount: "18% Off", rating: "4.3★", category: "Sports" },

    { name: "Mixer", image: mixer, price: "₹2,199", discount: "30% Off", rating: "4.4★", category: "Kitchen" },
    { name: "Oven", image: oven, price: "₹6,999", discount: "10% Off", rating: "4.2★", category: "Kitchen" },
    { name: "Cooker", image: cooker, price: "₹1,499", discount: "15% Off", rating: "4.5★", category: "Kitchen" },
    { name: "Fridge", image: fridge, price: "₹18,999", discount: "15% Off", rating: "4.3★", category: "Kitchen" },
    { name: "Kettle", image: kettle, price: "₹799", discount: "20% Off", rating: "4.6★", category: "Kitchen" },

    { name: "Jeans", image: jeans, price: "₹999", discount: "25% Off", rating: "4.7★", category: "Fashion" },
    { name: "Shoes", image: shoes, price: "₹1,499", discount: "18% Off", rating: "4.4★", category: "Fashion" },
    { name: "Purse", image: purse, price: "₹699", discount: "15% Off", rating: "4.5★", category: "Fashion" },
    { name: "Jacket", image: jacket, price: "₹1,999", discount: "20% Off", rating: "4.6★", category: "Fashion" },
    { name: "Hoodie", image: hoodie, price: "₹1,299", discount: "10% Off", rating: "4.3★", category: "Fashion" },

    { name: "arihant book", image: arihant, price: "₹299", discount: "20% Off", rating: "4.5★", category: "Books" },
    { name: "SSC Book", image: ssc, price: "₹349", discount: "25% Off", rating: "4.4★", category: "Books" },
    { name: "Geometry Set", image: geometry, price: "₹149", discount: "15% Off", rating: "4.3★", category: "Books" },
    { name: "Pen Set", image: pen, price: "₹99", discount: "10% Off", rating: "4.2★", category: "Books" },
    { name: "Color Set", image: colors, price: "₹499", discount: "20% Off", rating: "4.6★", category: "Books" },
  ];

  // Apply filtering
  const filteredItems = items.filter(item => {
    const matchesCategory = item.category === selectedCategory;
    let matchesSearch = true;

    if (selectedSuggestion) {
      matchesSearch = item.name.toLowerCase() === selectedSuggestion.toLowerCase();
    } else if (searchTerm) {
      matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    }

    return matchesCategory && matchesSearch;
  });

  // Clear selected suggestion when category changes
  useEffect(() => {
    if (selectedSuggestion) {
      clearSuggestion();
    }
  }, [selectedCategory]);

  return (
    <>
      <div className="top-banner">
        <img src={bg} alt="Top Banner" />
      </div>

      <h1 className="heading">Category</h1>

      <div className="cards">
        <div className="card" onClick={() => setSelectedCategory('Electronics')}>
          <img src={electronics} alt="Electronics" />
          <p>Electronics</p>
        </div>
        <div className="card" onClick={() => setSelectedCategory('Sports')}>
          <img src={sports} alt="Sports" />
          <p>Sports</p>
        </div>
        <div className="card" onClick={() => setSelectedCategory('Kitchen')}>
          <img src={kitchen} alt="Kitchen" />
          <p>Kitchen</p>
        </div>
        <div className="card" onClick={() => setSelectedCategory('Fashion')}>
          <img src={fashion} alt="Fashion" />
          <p>Fashion</p>
        </div>
        <div className="card" onClick={() => setSelectedCategory('Books')}>
          <img src={books} alt="Books & Stationary" />
          <p>Books & Stationary</p>
        </div>
      </div>

      <h2 className="heading">Trending Items ({selectedCategory})</h2>

      <div className="trending-cards">
        {filteredItems.length === 0 ? (
          <p style={{ textAlign: "center", padding: "20px" }}>No items found</p>
        ) : (
          filteredItems.map((item, index) => (
            <div className="trending-card" key={index}>
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="price">{item.price}</p>
              <p className="discount">{item.discount}</p>
              <p className="rating">{item.rating}</p>
              <button className="add-btn" onClick={() => addToCart(item)}>
                Add
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Home;
