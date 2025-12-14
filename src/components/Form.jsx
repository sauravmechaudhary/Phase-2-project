import React, { useState } from "react";
import axios from "axios";

const Form = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/messages", formData);
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Error sending message. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Your name</label>
      <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      <label>Email</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} required />
      <label>Message</label>
      <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
      <button type="submit">Send</button>
      {status && <p>{status}</p>}
    </form>
  );
};

export default Form;
