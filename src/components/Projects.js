import React from "react";

function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="project">
        <h3>Project 1</h3>
        <a href="https://github.com/your-username/project1" target="_blank">
          View on GitHub
        </a>
      </div>

      <div className="project">
        <h3>Project 2</h3>
        <a href="https://github.com/your-username/project2" target="_blank">
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export default Projects;