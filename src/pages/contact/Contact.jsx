import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name || !email || !message) {
      alert("Please fill all the fields.");
      return;
    }

    // Email sending logic would go here if backend or service is used

    setSubmitted(true);
  };

  return (
    <div className="contact-container">
      {!submitted ? (
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Contact Us</h2>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="confirmation">
          <h3>Your form is submitted!</h3>
          <button onClick={() => navigate('/')}>Go Back</button>
        </div>
      )}
    </div>
  );
}

export default Contact;
