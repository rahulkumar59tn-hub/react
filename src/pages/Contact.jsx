import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      alert(`Thank you ${form.name}! Your message is ready.`);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <>
      <section className="work">
        <h2>
          <i className="fas fa-handshake"></i> Let's Work Together
        </h2>
        <p>I'm open to new opportunities and exciting projects.</p>
        <a href="#contact" className="btn">
          Contact Me <i className="fas fa-arrow-right"></i>
        </a>
      </section>

      <section className="contact" id="contact">
        <h2>
          <i className="fas fa-envelope"></i> Contact Me
        </h2>

        <p>Feel free to reach out for opportunities or collaborations.</p>

        <div className="contact-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message <i className="fas fa-arrow-right"></i>
            </button>
          </form>

          <div className="contact-details">
            <p>
              <i className="fas fa-location-dot"></i> Madurai, Tamil Nadu
            </p>
            <p>
              <i className="fas fa-envelope"></i> rahulranjithkumar6383@gmail.com
            </p>
            <p>
              <i className="fab fa-linkedin"></i> linkedin.com/in/rahul-
            </p>
            <p>
              <i className="fab fa-github"></i> github.com/rahul
            </p>

            <div className="thank-you">Thank You! ☺</div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;