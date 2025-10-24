import React, { Component } from "react";
import "./Navbar.css";

class Navbar extends Component {
  state = {
    isOpen: false
  };

  toggleMenu = () => {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen
    }));
  };

  render() {
    return (
      <nav className="navbar">
        <h1 className="logo">🎬 MoovyGo</h1>
        <div className="hamburger" onClick={this.toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <ul className={`nav-links ${this.state.isOpen ? 'active' : ''}`}>
          <li>Now Playing</li>
          <li>Popular</li>
          <li>Top Rated</li>
          <li>Upcoming</li>
        </ul>
      </nav>
    );
  }
}

export default Navbar;