import paddyPlant from './Paddy.png';
import mlPic from './Chatbot.png';
import sql from './Health-Recommendation.png';
import bgImage from './night-sky-background-image.jpg';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: 'Plant Disease Detection',
      image: paddyPlant,
      description: 'Deep learning model to detect paddy plant diseases using CNN & VGG16.',
      technologies: ['Python', 'CNN', 'VGG16', 'Flask', 'OpenCV'],
      features: [
        'Detects multiple plant diseases',
        'End-to-end pipeline: preprocessing, training, deployment',
        'Helps farmers improve crop yields'
      ],
      github: 'https://github.com/vinoth-29/Paddydisease.detection',
    },
    {
      id: 2,
      title: 'GenAI RAG Chatbot',
      image: mlPic,
      description: 'RAG-based chatbot using React, Node.js, and local LLM for real-time document queries.',
      technologies: ['Python', 'LangChain', 'LLMs', 'React', 'Node.js', 'FAISS'],
      features: [
        'Fast semantic search with FAISS embeddings',
        'Generates contextual answers from documents',
        'Full pipeline: upload → chunk → embed → QA'
      ],
      github: 'https://github.com/vinoth-29/Gen-AI-Chatbot',
    },
    {
      id: 3,
      title: 'Adaptive Health Recommendation System',
      image: sql,
      description: 'Predicts diseases and provides personalized treatment using Linear SVC.',
      technologies: ['Python', 'ML', 'scikit-learn', 'Pandas'],
      features: [
        'Disease prediction from symptoms',
        'Tailored drug & treatment suggestions',
        'Reduces prescription errors'
      ],
      github: 'https://github.com/vinoth-29/Health-Recommendation-System/tree/main',
    }
  ];

  return (
    <>
      <div id="projects" className="projects-section">
        <div className="projects-header">
          <p className="projects-ghost">Projects</p>
          <h2 className="projects-title">Projects</h2>
          <p className="projects-subtitle">
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-image" />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-technologies">{project.technologies.join(', ')}</p>
                <ul className="project-features">
                  {project.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-github-link">
                  View on GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div 
        className="projects-hero"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="projects-hero-overlay">
          <h1>
            More projects on <span>Github</span>
          </h1>
          <p>
            I build solutions that solve real-world problems.
          </p>
          <a 
            href="https://github.com/vinoth-29"
            target="_blank"
            rel="noreferrer"
            className="projects-hero-btn"
          >
            GITHUB
          </a>
        </div>
      </div>
    </>
  );
};

export default Projects;