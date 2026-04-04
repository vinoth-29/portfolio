import { FaLinkedin, FaPhone, FaEnvelope, FaFileDownload } from 'react-icons/fa';
import resumePDF from './_Palaniappan.Res.pdf'; // update with your actual file name

const Contact = () => {
  return (
    <div id="contact" className="contact-section">

      {/* Header */}
      <div className="section-header">
        <p className="section-ghost">Contact</p>
        <h2 className="contact-title">Contact Me</h2>
        <p className="contact-subtitle">Below are the details to reach out to me!</p>
      </div>

      {/* Cards */}
      <div className="contact-grid">

        {/* LinkedIn */}
        <div className="contact-card">
  <a href="https://www.linkedin.com/in/palaniappan-e-412739313" target="_blank" rel="noreferrer">
    <div className="contact-icon">
      <FaLinkedin />
    </div>
  </a>
  <h4 className="contact-label">LINKEDIN</h4>
  <a href="https://www.linkedin.com/in/palaniappan-e-412739313" target="_blank" rel="noreferrer" className="contact-value contact-link">
    View Profile →
  </a>
</div>

        {/* Phone */}
        <div className="contact-card">
          <div className="contact-icon">
            <FaPhone />
          </div>
          <h4 className="contact-label">CONTACT NUMBER</h4>
          <p className="contact-value">+91 8220361610</p>
        </div>

        {/* Email */}
        <div className="contact-card">
  <a href="mailto:palanisps2508@gmail.com">
    <div className="contact-icon">
      <FaEnvelope />
    </div>
  </a>
  <h4 className="contact-label">EMAIL ADDRESS</h4>
  <a href="mailto:palanisps2508@gmail.com" className="contact-value contact-link">
    palanisps2508@gmail.com
  </a>
</div>
        {/* Resume */}
       {/* Resume */}
<div className="contact-card">
  <a href={resumePDF} download="Palani_.Res.pdf" target="_blank" rel="noopener noreferrer">
    <div className="contact-icon">
      <FaFileDownload />
    </div>
  </a>
  <h4 className="contact-label">RESUME</h4>
  <a href={resumePDF} download="Palani_.Res.pdf" className="contact-resume-btn" target="_blank" rel="noopener noreferrer">
    <FaFileDownload style={{ marginRight: 6 }} /> DOWNLOAD RESUME
  </a>
</div>
      </div>
    </div>
  );
};

export default Contact;