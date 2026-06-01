import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import './contact-us.css'; // Import the CSS file for styling



const MessageForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMesage] = useState("");

  const handleMessage = async (e) => {
    e.preventDefault();
    try {
      await axios
        .post(
          "http://localhost:4000/api/v1/message/send",
          { firstName, lastName, phone, email, message },
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
          }
        )
        .then((res) => {
          toast.success(res.data.message);
          setFirstName("");
          setLastName("");
          setEmail("");
          setPhone("");
          setMesage("");
        });
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
  < div className="contact-container">
  <h2>Contact Us</h2>
  <form onSubmit={handleSubmit} className="contact-form">
    <label> 
      Full Name
      <span className="required">(Required)</span>

      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Your full name"
        required
      />
    </label>
 
    <label> 
      Email
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Your email address"
        required
      />
    </label>

    <label> 
    Contact Number 
    <span className="required">(Required)</span>

      <input
        type="phone"
        name="phone"
        value={formData.email}
        onChange={handleChange}
        placeholder="Your contact number"
        required
      />
    </label>
      
      <label>
        Message
        <span className="required">(Required)</span>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message..."
          required
        ></textarea>
      </label>
    <button type="submit">Send Message</button>
    </form>
</div>
    </>

      );
};

export default MessageForm;
