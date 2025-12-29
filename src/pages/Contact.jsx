import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "service_aks2xf9",
      "template_50ix28e",
      form.current,
      "tRKHf_PERSExa97K6"
    ).then(
      () => alert("Message sent successfully!"),
      (error) => alert("Failed to send message")
    );
    form.current.reset();
  };

  return (
    <section className="page-section">
      <div className="section-inner">
        <h2>Contact Us</h2>
        <p>📞 +91 9113592725 | 📧 info@trainingacademy.com</p>
        <p>🎓 Free Demo Available</p>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="tel" name="phone" placeholder="Phone Number" required />
          <select name="course" required>
            <option value="">Select Course</option>
            <option>AWS Cloud</option>
            <option>DevOps</option>
            <option>Java + DSA</option>
            <option>Python + DSA</option>
          </select>
          <textarea name="message" placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
