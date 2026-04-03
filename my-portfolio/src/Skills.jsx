import React, { useEffect, useRef } from 'react';
import Python from './Python-Logo-PNG-Picture.png';
import ML from './ML-pic.jpg';
import Frontend from './frontend.webp';
import MERN from './MERN.jpg';
import DL from './DeepLearning.webp';
import SQL from './sql.jpg';

const Skills = () => {
    const skillsData = [
        { name: 'Python', img: Python },
        { name: 'Machine Learning', img: ML },
        { name: 'Frontend', img: Frontend },
        { name: 'MERN', img: MERN },
        { name: 'Deep Learning', img: DL },
        { name: 'SQL', img: SQL }
    ];

    const skillsSectionRef = useRef(null);

    useEffect(() => {
        const targetSection = skillsSectionRef.current;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.animationDelay = '0s';
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (targetSection) {
            observer.observe(targetSection);
        }

        return () => {
            if (targetSection) {
                observer.unobserve(targetSection);
            }
        };
    }, []);

    return (
        <div id="skills" className="skills-section" ref={skillsSectionRef}>
            <div className="skills-container">
                <div className="skills-left">
                    <h3 className="skills-subtitle">Skills</h3>
                    <div className="skills-grid">
                        {skillsData.map((skill, index) => (
                            <div key={index} className="skill-item">
                                <img src={skill.img} alt={skill.name} className="skill-image" />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="skills-right">
                    <h2 className="about-me-title">About Me</h2>
                    <p className="about-me-text">
                        An inventive Full stack machine learning engineer with a solid background in Deep Learning, machine learning and mern stack. Proficient in theoretical and practical model development, feature engineering, data cleaning, and preprocessing. Skilled in Creating a website using React and connect with Node js. Fluent with NumPy, and Pandas, and experienced with Python, SQL, and exploring Generative AI along with MCP.
                    </p>
                    <div className="info-list">
                        <div className="info-row">
                            <span className="label">Profile:</span>
                            <span className="value">Mern Stack & Machine Learning</span>
                        </div>
                        <div className="info-row">
                            <span className="label">Education:</span>
                            <span className="value">Bachelor of Technology</span>
                        </div>
                        <div className="info-row">
                            <span className="label">Language:</span>
                            <span className="value">English, Tamil, Hindi (Basic)</span>
                        </div>
                        <div className="info-row">
                            <span className="label">Skills:</span>
                            <span className="value">Python, ML, Mern Stack, DL, SQL</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skills;