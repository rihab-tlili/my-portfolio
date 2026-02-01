import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaAward, FaDownload } from 'react-icons/fa';
import '../styles/Hero.css'

const Hero = () => {
  const [text, setText] = useState('');
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = useMemo(() => [
    "Full Stack Developer",
    "React Specialist", 
    "Node.js Expert",
    "MERN Stack Developer",
    "Business Computing Graduate"
  ], []);

  useEffect(() => {
    const tick = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];
      
      let updatedText = isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(tick, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles]);

  const techStack = [
    { icon: <FaReact />, label: "React", color: "#61DAFB" },
    { icon: <FaNodeJs />, label: "Node.js", color: "#339933" },
    { icon: <FaDatabase />, label: "MongoDB", color: "#47A248" },
    { icon: <FaGitAlt />, label: "Git", color: "#F05032" },
    { icon: <FaAward />, label: "Certified", color: "#F59E0B" }
  ];

  return (
    <section id="home" className="hero-section">
      {/* Animated Background Elements */}
      <div className="hero-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      <div className="container-custom">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Professional Badge */}
            <motion.div 
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="badge-content">
                <div className="badge-dot"></div>
                <span>Open for Opportunities</span>
              </div>
              <div className="badge-tag">Remote & On-site</div>
            </motion.div>

            {/* Main Title */}
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Rihab Tlili</span>
              <br />
              <div className="typing-container">
                <span className="typing-text">{text}</span>
                <span className="cursor">|</span>
              </div>
            </h1>

            {/* Description - UPDATED */}
            <p className="hero-description">
              <strong>Business Computing Graduate</strong> with 6+ months of intensive Full Stack 
              professional training and 2 months of hands-on internship experience. 
              Passionate about creating efficient, scalable web applications using modern 
              JavaScript technologies. I combine technical expertise with business acumen 
              to deliver solutions that drive real value.
            </p>

            {/* Tech Stack */}
            <div className="tech-stack">
              {techStack.map((tech, index) => (
                <motion.div 
                  key={index}
                  className="tech-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div 
                    className="tech-icon"
                    style={{ color: tech.color }}
                  >
                    {tech.icon}
                  </div>
                  <span className="tech-label">{tech.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats - UPDATED */}
            <div className="hero-stats">
              <div className="stat-item">
                <motion.div 
                  className="stat-number"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  6+
                </motion.div>
                <div className="stat-label">Months Pro Training</div>
              </div>
              <div className="stat-item">
                <motion.div 
                  className="stat-number"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                >
                  2+
                </motion.div>
                <div className="stat-label">Months Internship</div>
              </div>
              <div className="stat-item">
                <motion.div 
                  className="stat-number"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  B.Sc.
                </motion.div>
                <div className="stat-label">Business Computing</div>
              </div>
              <div className="stat-item">
                <motion.div 
                  className="stat-number"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                >
                  3+
                </motion.div>
                <div className="stat-label">Certifications</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-actions">
              <motion.a
                href="#contact"
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
                <FaDownload className="btn-icon" />
              </motion.a>
              
              <motion.a
                href="#skills"
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Skills
                <span className="btn-icon">↓</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Visual Element - Developer Dashboard */}
          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="dashboard-visual">
              {/* Code Terminal */}
              <div className="code-terminal glass-card">
                <div className="terminal-header">
                  <div className="terminal-dots">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <span className="terminal-title">developer.js</span>
                </div>
                <div className="terminal-content">
                  <div className="code-line">
                    <span className="code-keyword">const</span> developer = new <span className="code-class">Developer</span>();
                  </div>
                  <div className="code-line">
                    developer.<span className="code-property">education</span> = <span className="code-string">"B.Sc. Business Computing"</span>;
                  </div>
                  <div className="code-line">
                    developer.<span className="code-property">training</span> = <span className="code-string">"6+ Months Full Stack"</span>;
                  </div>
                  <div className="code-line">
                    developer.<span className="code-property">internship</span> = <span className="code-string">"2+ Months Experience"</span>;
                  </div>
                  <div className="code-line">
                    developer.<span className="code-property">skills</span> = [<span className="code-string">"React"</span>, <span className="code-string">"Node.js"</span>, <span className="code-string">"MongoDB"</span>];
                  </div>
                  <div className="code-line">
                    <span className="code-keyword">return</span> developer.<span className="code-function">build</span>();
                  </div>
                </div>
              </div>

              {/* Skills Chart */}
              <div className="skills-chart glass-card">
                <h4>Skill Proficiency</h4>
                <div className="chart-bars">
                  {['React', 'Node.js', 'MongoDB', 'Business Analysis'].map((skill, i) => (
                    <div key={i} className="chart-bar">
                      <span className="chart-label">{skill}</span>
                      <div className="chart-progress">
                        <motion.div 
                          className="chart-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${85 - i * 5}%` }}
                          transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                        />
                      </div>
                      <span className="chart-percent">{85 - i * 5}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;