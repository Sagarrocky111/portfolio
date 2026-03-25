import React from 'react';
import './Projects.css'; // We'll create this next

const Projects = () => {
  const myProjects = [
    {
      title: "Portfolio Website",
      description: "A colorful React portfolio showing my skills and work.",
      icon: "🎨", 
      link: "#"
    },
    {
      title: "E-Commerce App",
      description: "A full-stack shopping application with payment integration.",
      icon: "🛒",
      link: "#"
    }
  ];

  return (
    <section id="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {myProjects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-icon">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} className="project-button">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;