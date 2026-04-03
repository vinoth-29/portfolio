import Navbar from './Navbar';
import About from './About'; 
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';
const App=()=>{
  return(
    <div>
      <Navbar/>
      <div id="home"></div>
      <About />
      <Skills/>
      <Experience/>
      <Projects/>
      <Contact/>
    </div>
  );
}
export default App