import React from "react";
import Hero from "../components/Hero";
import contactImage from "../assets/contact.webp";
import Form from "../components/Form";
import Footer from "../components/Footer";
const Contact = () => {
  return (
    <div>
      <Hero
        title="Our Contact"
        description="At Madina Electronic, we believe in providing exceptional customer service. Whether you have a question about a product, need support with your order, or simply want to learn more about our offerings, we are here to help. Our team is committed to ensuring that your shopping experience is smooth and satisfying. Reach out to us via phone, email, or by filling out the contact form below, and we’ll get back to you as soon as possible."
        img={contactImage}
      />
      <div>
        <Form />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Contact;
