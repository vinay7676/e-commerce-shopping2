import React from 'react';
import './Shop.css';
import Footer from '../../components/footer/Footer';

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

function Shop({ addToCart }) {
  const shopItems = [
    { name: "Mobile", image: mobile, price: "₹15,000", discount: "10% Off", rating: "4.5★" },
    { name: "Charger", image: charger, price: "₹799", discount: "15% Off", rating: "4.2★" },
    { name: "Laptop", image: laptop, price: "₹55,000", discount: "12% Off", rating: "4.7★" },
    { name: "TV", image: tv, price: "₹25,000", discount: "20% Off", rating: "4.3★" },
    { name: "Speaker", image: speaker, price: "₹1,999", discount: "25% Off", rating: "4.6★" },
    { name: "Bat", image: bat, price: "₹999", discount: "10% Off", rating: "4.1★" },
    { name: "Ball", image: ball, price: "₹199", discount: "5% Off", rating: "4.0★" },
    { name: "Football", image: football, price: "₹599", discount: "20% Off", rating: "4.4★" },
    { name: "Tennis Racket", image: tennis, price: "₹899", discount: "15% Off", rating: "4.2★" },
    { name: "Hockey Stick", image: hockey, price: "₹1,199", discount: "18% Off", rating: "4.3★" },
    { name: "Mixer", image: mixer, price: "₹2,199", discount: "30% Off", rating: "4.4★" },
    { name: "Oven", image: oven, price: "₹6,999", discount: "10% Off", rating: "4.2★" },
    { name: "Cooker", image: cooker, price: "₹1,499", discount: "15% Off", rating: "4.5★" },
    { name: "Fridge", image: fridge, price: "₹18,999", discount: "15% Off", rating: "4.3★" },
    { name: "Kettle", image: kettle, price: "₹799", discount: "20% Off", rating: "4.6★" },
    { name: "Jeans", image: jeans, price: "₹999", discount: "25% Off", rating: "4.7★" },
    { name: "Shoes", image: shoes, price: "₹1,499", discount: "18% Off", rating: "4.4★" },
    { name: "Purse", image: purse, price: "₹699", discount: "15% Off", rating: "4.5★" },
    { name: "Jacket", image: jacket, price: "₹1,999", discount: "20% Off", rating: "4.6★" },
    { name: "Hoodie", image: hoodie, price: "₹1,299", discount: "10% Off", rating: "4.3★" },
    { name: "arihant book", image: arihant, price: "₹299", discount: "20% Off", rating: "4.5★" },
    { name: "SSC Book", image: ssc, price: "₹349", discount: "25% Off", rating: "4.4★" },
    { name: "Geometry Set", image: geometry, price: "₹149", discount: "15% Off", rating: "4.3★" },
    { name: "Pen Set", image: pen, price: "₹99", discount: "10% Off", rating: "4.2★" },
    { name: "Color Set", image: colors, price: "₹499", discount: "20% Off", rating: "4.6★" },
  ];

  return (
    <>
      <h1 className="heading">Shop Items</h1>
      <div className="trending-cards">
        {shopItems.map((item, index) => (
          <div className="trending-card" key={index}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p className="price">{item.price}</p>
            <p className="discount">{item.discount}</p>
            <p className="rating">{item.rating}</p>
            <button
              className="add-btn"
              onClick={() => addToCart(item)}
            >
              Add
            </button>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default Shop;
