import React, { useState } from "react";

import Intro from "./components/Intro";
import About from "./components/About";
import Objective from "./components/Objective";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Hobbies from "./components/Hobbies";
import Footer from "./components/Footer";
import "./style/App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode(!darkMode);
  const handleDownload = () => window.print();

  // 🔸 Data
  const personalInfo = {
    title: "Front-End Web Developer",
    email: "rameesa@example.com",
    phone: "+92 300 1234567",
    linkedIn: "linkedin.com/in/rameesa",
    github: "github.com/rameesa",
  };

  const aboutText =
    "I’m a highly motivated Front-End Web Developer with a strong passion for creating interactive, responsive, and visually appealing web applications. I enjoy transforming complex ideas into elegant, user-friendly interfaces using technologies like React, JavaScript, and CSS. I have a deep appreciation for clean design, maintainable code, and continuous learning. I’m driven by curiosity and a desire to build digital experiences that make a real difference.";

  const objective =
    "To secure a position as a Front-End Developer in a dynamic organization where I can leverage my technical skills, creativity, and problem-solving mindset to deliver modern, high-performing, and accessible web applications.";

  const skills = {
    professional: ["HTML", "CSS", "JavaScript", "React", "Git/GitHub"],
    soft: ["Teamwork", "Creativity", "Communication", "Problem Solving"],
  };

  const education = [
    {
      degree: "BS Software Engineering",
      institute: "UMT",
      year: "2023-Continue",
    },
    {
      degree: "Intermediate (Pre-Engineering)",
      institute: "UGI",
      year: "2021 - 2023",
    },
  ];

  const experiences = [
    { role: "React Intern", company: "Tech Solutions", year: "2024" },
    {
      role: "Front-End Developer (Freelance)",
      company: "Upwork",
      year: "2023 - Present",
    },
  ];

  const hobbies = ["Coding", "Designing", "Reading", "Photography"];
  const footerText = "© 2025 Rameesa Sumair Khan. All rights reserved.";

  return (
    <div className={`cv-container ${darkMode ? "dark-mode" : ""}`}>
      {/* ===== HEADER SECTION ===== */}
      <header className="cv-header">
  <div className="header-left">
    <img src="/profilepic.jpg" alt="Rameesa" className="profile-pic" />
  </div>

  <div className="header-right">
    <h1>Rameesa Sumair</h1>
    <h2>{personalInfo.title}</h2>

    <div className="info-list">
      <p><strong>Email:</strong> {personalInfo.email}</p>
      <p><strong>Phone:</strong> {personalInfo.phone}</p>
      <p><strong>LinkedIn:</strong> {personalInfo.linkedIn}</p>
      <p><strong>GitHub:</strong> {personalInfo.github}</p>
    </div>

    <div className="header-buttons">
      <button onClick={toggleTheme} className="toggle-btn">
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <button onClick={handleDownload} className="download-btn">
        ⬇️ Download CV
      </button>
    </div>
  </div>
</header>

      {/* ===== BODY SECTIONS ===== */}
      <Intro info={personalInfo} />
      <About aboutText={aboutText} />
      <Objective objective={objective} />
      <Skills skills={skills} />
      <Education education={education} />
      <Experience experiences={experiences} />
      <Hobbies hobbies={hobbies} />
      <Footer footerText={footerText} />
    </div>
  );
}

export default App;
