import profileImage from './Palaniclg_photo.jpeg';

const About = () => {
  return (
    <div id="about" className="about-section">
      <div className="about-text">
        <h4 id="about-hi" className="fade-in">Hi</h4>
        <h1 id="about-name" className="fade-in delay-1">I'm <span>Palaniappan.E</span></h1>
        <h3 id="about-role" className="fade-in delay-2">Fullstack AI developer</h3>
      </div>
      <div className="about-image-container">
        <img src={profileImage} alt="Palaniappan.E" id="about-image"></img>
      </div>
    </div>
  )
}
export default About