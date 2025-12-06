import React, { Component } from "react";
import { FaWhatsapp } from "react-icons/fa";

class Header extends Component {
  render() {
    const { title, } = this.props;

    return (
      <header className="main-header">
        <div className="header-inner">
          <div className="header-title-row">
            <FaWhatsapp className="wa-icon" />
            <h1 className="header-title">{title}</h1>
          </div>

          {}
          <nav className="header-links">
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
    );
  }
}

export default Header;
