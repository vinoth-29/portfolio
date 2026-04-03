const Experience = () => {
  return (
    <div id="experience" className="Exp-full">
      <h2 className="Exp-title">Experience</h2>
      <hr className="Exp-divider" />

      <div className="Exp-container">
        <p className="Exp-duration">Nov 2025 – Feb 2026</p>
        <h3 className="Exp-position">AI Engineer Intern</h3>
        <p className="Exp-company">RESOLUTE AI SOFTWARES</p>
        <ul className="Exp-points">
          <li>Worked with OpenCV for computer vision and image processing tasks.</li>
          <li>Developed and implemented computer vision solutions for real-world applications.</li>
          <li>Collaborated with team members on AI-based projects.</li>
          <li>Gained hands-on experience in AI model development and deployment.</li>
          <li>Performed image annotation using LabelImg for training datasets.</li>
          <li>Utilized YOLO models for object detection and integrated them with Streamlit applications.</li>
          <li>Developed a drone-based agricultural monitoring system for both image and video analysis.</li>
        </ul>
      </div>

      {/* Education Section */}
      <h2 className="Exp-title" style={{ marginTop: "70px" }}>Education</h2>
      <hr className="Exp-divider" />

      <div className="Edu-grid">
        <div className="Edu-card">
          <p className="Exp-duration">2021 – 2025</p>
          <h3 className="Exp-position">
            Bachelor of Technology<br />
            (Computer Science With Artificial Intelligence & Machine Learning)
          </h3>
          <p className="Exp-company">
            Vel Tech Rangarajan Dr.Sagunthala R&D Institute of Science and Technology, Chennai
          </p>
          <p className="Edu-grade">CGPA: 7.7</p>
        </div>

        <div className="Edu-card">
          <p className="Exp-duration">2019 – 2021</p>
          <h3 className="Exp-position">Higher Secondary School</h3>
          <p className="Exp-company">Senthil Public School, Salem</p>
          <p className="Edu-grade">10th Percentage: 84%</p>
          <p className="Edu-grade">12th Percentage: 85%</p>
        </div>
      </div>
    </div>
  );
};

export default Experience;