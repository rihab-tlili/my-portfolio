import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Experience.css' 
import { 
  FaCalendarAlt, 
  FaBuilding, 
  FaClock, 
  FaCode, 
  FaUsers, 
  FaGraduationCap, 
  FaBriefcase, 
  FaRocket,
  FaChevronRight
} from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      period: "Jun 2025",
      title: "Business Computing Graduate",
      company: "University of Sfax",
      duration: "Bachelor's Degree",
      description: "Specialized in business computing, combining technical skills with business understanding for effective digital solutions.",
      skills: ["Project Management", "Business Analysis", "System Design", "Agile Methods"],
      icon: <FaGraduationCap />,
      color: "#6366f1"
    },
    {
      period: "Mar-Jun 2025",
      title: "Full Stack JS Training",
      company: "Professional Training Center",
      duration: "6 Months Intensive",
      description: "Comprehensive training in MERN stack development, mastering both frontend and backend technologies with hands-on projects.",
      skills: ["React", "Node.js", "MongoDB", "Express", "REST APIs", "Git"],
      icon: <FaCode />,
      color: "#10b981"
    },
    {
      period: "Jul 2024 & Mar-May 2025",
      title: "Professional Internship",
      company: "Tech Solutions Company",
      duration: "4 Months Total",
      description: "Practical experience in real-world projects, implementing full-stack solutions and collaborating with development teams.",
      skills: ["Project Development", "Team Collaboration", "Code Review", "Deployment"],
      icon: <FaBriefcase />,
      color: "#f59e0b"
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="experience-header">
          <h2 className="experience-title">Professional Journey</h2>
          <p className="experience-subtitle">
            From academic studies to professional development training
          </p>
        </div>

        {/* Horizontal Experience Cards */}
        <div className="experience-cards">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className="experience-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5 }}
            >
              {/* Timeline Connector */}
              {index < experiences.length - 1 && (
                <div className="timeline-connector">
                  <div className="connector-line"></div>
                  <div className="connector-arrow">
                    <FaChevronRight />
                  </div>
                </div>
              )}

              {/* Card Header */}
              <div className="card-header">
                <div 
                  className="card-icon"
                  style={{ backgroundColor: exp.color }}
                >
                  {exp.icon}
                </div>
                <div className="card-date">
                  <FaCalendarAlt className="date-icon" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="card-content">
                <h3 className="card-title">{exp.title}</h3>
                <div className="card-meta">
                  <span className="company">
                    <FaBuilding className="meta-icon" />
                    {exp.company}
                  </span>
                  <span className="duration">
                    <FaClock className="meta-icon" />
                    {exp.duration}
                  </span>
                </div>
                <p className="card-description">{exp.description}</p>
                
                <div className="card-skills">
                  {exp.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex} 
                      className="skill-tag"
                      style={{ 
                        backgroundColor: `${exp.color}15`,
                        color: exp.color,
                        borderColor: `${exp.color}30`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Accent */}
              <div 
                className="card-accent"
                style={{ backgroundColor: exp.color }}
              ></div>
            </motion.div>
          ))}
        </div>

        {/* Learning Path */}
        <div className="learning-path">
          <div className="path-header">
            <FaRocket className="path-icon" />
            <h3>My Learning Path</h3>
          </div>
          <div className="path-steps">
            <div className="path-step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h4>Academic Foundation</h4>
                <p>Business Computing Degree</p>
              </div>
            </div>
            <div className="path-step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h4>Technical Training</h4>
                <p>Full Stack JS Mastery</p>
              </div>
            </div>
            <div className="path-step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h4>Professional Experience</h4>
                <p>Internship & Real Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;