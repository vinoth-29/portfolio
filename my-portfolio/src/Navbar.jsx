import { useEffect, useState } from 'react';

const links = [
  { name: 'Home', path: '#home' },
  { name: 'About', path: '#about' },
  { name: 'Experience', path: '#experience' },
  { name: 'Projects', path: '#projects' },
  { name: 'Contact', path: '#contact' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = links.map((link) => document.querySelector(link.path));

    const handleScroll = () => {
      const scrollTop = window.pageYOffset;

      // Keep Home active at the very top of the page
      if (scrollTop < 120) {
        setActiveSection('home');
        return;
      }

      let found = 'home';

      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (section) {
          const sectionTop = section.offsetTop - 80; // navbar offset
          if (scrollTop >= sectionTop) {
            found = links[i].path.replace('#', '');
            break;
          }
        }
      }

      setActiveSection(found);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="navbar-logo">Palaniappan.E</h2>
        <ul className="navbar-menu">
          {links.map((link) => (
            <li key={link.name} className="navbar-item">
              <a
                href={link.path}
                className={`navbar-link ${activeSection === link.path.replace('#', '') ? 'active' : ''}`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;