// ...existing code...
import React, { Component } from "react";
import Navbar from "./components/Navbar/Navbar.js";
import Banner from "./components/Banner/Banner.js";
import MovieList from "./components/MovieList/MovieList.js";
import "./App.css";

class App extends Component {
  render() {
    return (
      <div className="App">
        <Navbar />
        <Banner />
        <MovieList />
      </div>
    );
  }
}

export default App;
// ...existing code...