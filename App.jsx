import React, { useState, useEffect } from 'react';
import './port.css';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);

  const skills = [
    { name: "Java", level: 90 },
    { name: "Python", level: 50 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "Spring Boot", level: 85 },
    { name: "MySQL", level: 75 },
    { name: "Git", level: 80 },
    { name: "REST APIs", level: 85 }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={darkMode ? 'dark-mode' : 'light-mode'}>
      {loading ? (
        <div className="preloader">
          <div className="preloader-logo">PK</div>
          <p>Loading Portfolio...</p>
        </div>
      ) : (
        <>
          <header className="header slide-down">
            <h1 className="fade-in">Pradeep Kumar Gottapu</h1>
            <nav>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#skills">Skills</a>
              <a href="#education">Education</a>
              <a href="#blog">Blog</a>
              <a href="#contact">Contact</a>
            </nav>
            <button onClick={() => setDarkMode(!darkMode)} className="theme-toggle">
              {darkMode ? '🌞' : '🌙'}
            </button>
          </header>

          <section className="hero zoom-in">
            <h2>Building Full Stack & Machine Learning Solutions with Precision & Passion.</h2>
            <a href="https://drive.google.com/file/d/1Pi_UzJXG_ML3L9_I4IuzFaKdYZ_XGyop/view?usp=drive_link" download className="btn">Download Resume</a>
          </section>

          <section id="about" className="fade-in">
            <h3>About Me</h3>
            <p>
              I am a passionate Full Stack Developer with a background in Computer Science and hands-on experience in building modern web applications. I specialize in Java, Spring Boot, React.js, and MySQL, and enjoy developing scalable backend services and interactive user interfaces. During my learning journey, I have built several projects including a Full Stack Inventory Management System, Credit Card Fraud Detection using Machine Learning, and an E-commerce Web Application prototype.

I am highly motivated to continuously learn new technologies, improve my problem-solving skills, and contribute to building efficient and reliable software solutions. My goal is to grow as a software developer and work on impactful projects in a collaborative development environment.
            </p>
          </section>

          <section id="projects" className="fade-in">
            <h3>Projects</h3>
            <div className="project-grid">
              <div className="project-card">
                <h4>Credit Card Fraud Detection</h4>
                <p>Tech Stack: Python, Machine Learning, Google Colab</p>
                <p>Developed models using Isolation Forest, One-Class SVM, DBSCAN, LOF, and Autoencoders. Achieved 96% accuracy.</p>
                <a href="https://github.com/Pradeepkumar0534/Mini-Project" target="_blank">GitHub</a>
              </div>
              <div className="project-card">
                <h4>Crop Price Prediction</h4>
                <p>Tech Stack: Python, BiLSTM, XGBoost, Google Colab</p>
                <p>Hybrid BiLSTM + XGBoost model for predicting crop prices. R² = 0.92, RMSE = 0.033, MAE = 0.012. Used SHAP for transparency.</p>
                <a href="https://github.com/Pradeepkumar0534/A-Multi-Modal-Deep-Learning-Framework-for-Crop-Price-Prediction-on-Crop-Price-Prediction-Dataset" target="_blank">GitHub</a>
              </div>
              <div className= "project-card">
                <h4>Personal project on JAVA FULL STACK</h4>
                <p>Tech stack: JAVA, spring boot, MySQL, React, HTML5 and CSS</p>
                <p>TThis project is a prototype of an online shopping platform developed using React.js, Java Spring Boot, and MySQL. The application allows users to register, log in, browse products, view product details, add items to a shopping cart, and place orders through a checkout process. The frontend provides an interactive user interface, while the backend handles business logic and exposes RESTful APIs for product, cart, and order management. The system follows a modular architecture with CRUD operations and database integration. The application was containerized using Docker and deployed on AWS EC2 to demonstrate real-world cloud deployment and full-stack development skills.</p>
                <a href="https://github.com/pradeep181103/JAVA-PERSONAL-PROJECT" target="_blank">GitHub</a>
              </div>
            </div>
          </section>

          <section id="skills" className="fade-in">
            <h3>Skills</h3>
            <div className="skill-bars">
              {skills.map(skill => (
                <div key={skill.name} className="skill">
                  <label>{skill.name}</label>
                  <div className="progress">
                    <div className="progress-fill" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="education" className="fade-in">
            <h3>Education</h3>
            <ul>
              <li><strong>DRK College of Engineering</strong>, B.Tech CSE (2021–2025) – CGPA: 6.5</li>
              <li><strong>Narayana Junior College</strong> (2019–2021) – 80.3%</li>
              <li><strong>SSD Grammar High School</strong> (2019) – GPA: 8.2</li>
            </ul>
          </section>

          <section id="blog" className="fade-in">
            <h3>Blog</h3>
            <p>Coming soon: Articles on Java Full Stack, React Projects, and Machine Learning case studies.</p>
          </section>

          <section id="contact" className="fade-in">
            <h3>Contact</h3>
            <form action="https://formspree.io/f/mwkggnoz" method="POST">
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
              <textarea name="message" placeholder="Your Message" required></textarea>
              <button type="submit">Send Message</button>
            </form>
            <ul>
              <li>Email: <a href="mailto:pradeepkumargottapu1814@gmail.com">pradeepkumargottapu1814@gmail.com</a></li>
              <li>GitHub: <a href="https://github.com/pradeep181103" target="_blank" rel="noopener noreferrer">pradeep181103</a></li>
              <li>LinkedIn: <a href="https://linkedin.com/in/pradeep-kumar-gottapu-147538241" target="_blank" rel="noopener noreferrer">Profile</a></li>
            </ul>
          </section>

          <footer className="fade-in">
            &copy; {new Date().getFullYear()} Pradeep Kumar Gottapu
          </footer>
        </>
      )}
    </div>
  );
}
