import { FaPaperPlane, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-container glass">
          <div className="contact-content">
            <span className="subtitle">Get In Touch</span>
            <h2>Let's Build <br /><span className="text-gradient">Something Amazing</span></h2>
            <p>
              Siap mengubah ide menjadi aplikasi? Konsultasikan kebutuhanmu sekarang. 
              Gratis konsultasi teknis 30 menit.
            </p>
            
            <div className="contact-methods">
              <a href="#" className="method-item">
                <div className="icon-box"><FaWhatsapp /></div>
                <div>
                  <strong>WhatsApp</strong>
                  <span>+62 812 3456 7890</span>
                </div>
              </a>
              <a href="#" className="method-item">
                <div className="icon-box"><FaEnvelope /></div>
                <div>
                  <strong>Email</strong>
                  <span>hello@appmaster.id</span>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label>Project Type</label>
              <select>
                <option>Select Option</option>
                <option>Mobile App (Android/iOS)</option>
                <option>UI/UX Design</option>
                <option>Maintenance</option>
              </select>
            </div>
            <div className="form-group">
              <label>Budget Range</label>
              <select>
                <option>Select Budget</option>
                <option>15 - 30 Juta</option>
                <option>30 - 75 Juta</option>
                <option>75 Juta +</option>
              </select>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" placeholder="Tell us about your app idea..."></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Send Message <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
