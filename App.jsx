import React from "react";
import "./App.css";
import profile from "./me.JPG";

function App() {
  return (
    <div>
      <div className="header">
        <img src={profile} alt="Likhita" className="profile-img" />
        <h1>Sangati Likhita</h1>
        <p className="tagline">
          Computer Science Student | Aspiring Coder
        </p>
      </div>

      <div className="navbar">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#personal-info">Personal Info</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="container">

        <div className="section" id="about">
          <h2>About Me</h2>
          <p>
            I am a Computer Science Engineering student passionate about
            designing user-friendly web interfaces. I enjoy learning new
            technologies and building creative, responsive websites.
          </p>
        </div>

        <div className="section" id="skills">
          <h2>Skills</h2>
          <ul>
            <li>Java Programming</li>
            <li>HTML & CSS</li>
            <li>JavaScript Basics</li>
            <li>Data Structures</li>
            <li>C Language</li>
            <li>React</li>
          </ul>
        </div>

        <div className="section" id="projects">
          <h2>Projects</h2>
          <ul>
            <li>
              <b>Portfolio Website:</b> Personal portfolio using HTML & CSS.
            </li>
            <li>
              <b>Login Page:</b> Styled responsive login interface.
            </li>
          </ul>
        </div>

        <div className="section" id="education">
          <h2>Education</h2>
          <p>
            <b>B.Tech – Computer Science</b>
            <br />
            KL University
            <br />
            2025 – 2029
          </p>
        </div>

        <div className="section" id="certifications">
          <h2>Certifications</h2>
          <ul>
            <li>HTML & CSS – FreeCodeCamp</li>
            <li>Python Basics – Coursera</li>
          </ul>
        </div>

        <div className="section" id="personal-info">
          <h2>Personal Info</h2>
          <ul>
            <li><b>Full Name:</b> Sangati Likhita</li>
            <li><b>Date of Birth:</b> 26/07/2008</li>
            <li><b>Location:</b> Telangana, India</li>
            <li><b>Languages Known:</b> English, Telugu</li>
            <li><b>Hobbies:</b> Dancing, Coding, Listening to Music</li>
          </ul>
        </div>

        <div className="section" id="contact">
          <h2>Contact Me</h2>
          <ul>
            <li>Email: sangatilikhita@gmail.com</li>
            <li>
              LinkedIn:
              <a
                href="https://www.linkedin.com/in/sangatilikhita"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/sangatilikhita
              </a>
            </li>
          </ul>
        </div>

      </div>
      <div className="footer">
        © 2026 Sangati Likhita | All Rights Reserved
      </div>
    </div>
  );
}

export default App;