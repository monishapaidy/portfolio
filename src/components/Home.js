import React from "react";

function Home() {
  return (
    <div className="container">
      <img
        src="https://via.placeholder.com/150"
        alt="profile"
        className="profile"
      />

      <h1>P Monisha</h1>

      <h2>About Me</h2>
      <p>I am a student passionate about web development.</p>

      <h2>Research Interests</h2>
      <p>AI, Web Development, Data Science</p>

      <h2>Personal Details</h2>
      <ul>
        <li>Phone: 7893774835</li>
        <li>Email: paidymoni@gmail.com</li>
        <li>College Email: se22uari118@mahindrauniversity.edu.in</li>
        <li>Skills: React, JavaScript, C, HTML</li>
      </ul>
    </div>
  );
}

export default Home;