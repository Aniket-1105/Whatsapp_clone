// src/About.js
import React, { Component } from "react";

class About extends Component {
  render() {
    const { name, role, aboutText } = this.props;

    return (
      <section id="about" className="card about-card">
        <h2>About Section</h2>

        <p>
          Hi, I&apos;m <span className="highlight">{name}</span>, a{" "}
          <span className="highlight">{role}</span>.
        </p>

        <p>{aboutText}</p>

        
      </section>
    );
  }
}

export default About;
