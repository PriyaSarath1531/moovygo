import React, { Component } from "react";
import "./Navbar.css";

class Navbar extends Component {
  render() {
    return (
      <nav className="navbar">
        <h1 className="logo">🎬 MoovyGo</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>Movies</li>
          <li>Popular</li>
          <li>Top Rated</li>
          <li>Upcoming</li>
        </ul>
      </nav>
    );
  }
}

export default Navbar;
