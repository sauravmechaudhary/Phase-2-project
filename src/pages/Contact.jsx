import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent!\nName: ${name}\nEmail: ${email}\nMessage: ${message}`);
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <div className="contact-page">
      <h1 className="section-title">Contact Us</h1>
      <div className="contact-grid">
        <div className="card">
          <p><strong>Company:</strong> Raditya Films Ltd.</p>
          <p><strong>Business ID:</strong> FI-12345678</p>
          <p><strong>Phone:</strong> +358 40 123 4567</p>
          <p><strong>Email:</strong> hello@radityafilms.com</p>
          <p><strong>Address:</strong> Kauppakatu 12, Helsinki, Finland</p>
        </div>
        <div className="card">
          <form onSubmit={handleSubmit}>
            <label>Your name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label>Message</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
            <button className="btn btn-primary" type="submit">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
