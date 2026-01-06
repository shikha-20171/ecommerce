export default function Contact() {
  return (
    <div className="contact-page">
      {/* Heading */}
      <h1 className="contact-heading">Contact Us</h1>

      {/* Contact Form Box */}
      <div className="contact-box">
        <form>
          <input type="text" placeholder="Your Name" className="input" required />
          <input type="email" placeholder="Your Email" className="input" required />
          <textarea placeholder="Your Message" className="input textarea" required></textarea>
          <button type="submit" className="btn">Send</button>
        </form>
      </div>
    </div>
  );
}
