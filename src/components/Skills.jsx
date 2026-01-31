import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Skills.css'
const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Mastery",
      skills: [
        { name: "React.js", level: 95 },
        { name: "JavaScript ES6+", level: 90 },
        { name: "HTML5/CSS3", level: 95 },
        { name: "Bootstrap", level: 90 },
        { name: "Redux", level: 80 }
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "REST APIs", level: 90 },
        { name: "MySQL", level: 75 }
      ]
    },
    {
      title: "Tools & Methods",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Scrum", level: 95 },
        { name: "Linux", level: 80 },
        { name: "Agile", level: 85 },
        { name: "Project Management", level: 80 }
      ]
    }
  ];

  const certifications = [
    { name: "Full Stack JS Certification", duration: "6 months" },
    { name: "Scrum Master Certified", duration: "Professional" },
    { name: "English Proficiency", duration: "Advanced" },
    { name: "Business Computing", duration: "Specialization" }
  ];

  return (
    <section id="skills" className="skills-section section-padding">
      <div className="container-custom">
        <h2 className="section-title">Technical Skills & Certifications</h2>
        
        <p className="section-subtitle">
          Professional training in modern web technologies with hands-on experience
        </p>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.2 }}
            >
              <div className="category-header">
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: skillIndex * 0.1 + catIndex * 0.2, duration: 1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div 
          className="certifications-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="certifications-title">Professional Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-icon">✓</div>
                <div className="cert-content">
                  <h4>{cert.name}</h4>
                  <p>{cert.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;