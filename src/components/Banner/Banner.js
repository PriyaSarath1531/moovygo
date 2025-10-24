import React, { Component } from "react";
import "./Banner.css";

class Banner extends Component {
  state = { bannerMovie: null };

  async componentDidMount() {
    const res = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?api_key=b823a477ba13ee6b5e96eacd55adfbb1"
    );
    const data = await res.json();
    const randomMovie =
      data.results[Math.floor(Math.random() * data.results.length)];
    this.setState({ bannerMovie: randomMovie });
  }

  render() {
    const { bannerMovie } = this.state;

    return (
      <header
        className="banner"
        style={{
          backgroundImage: bannerMovie
            ? `url(https://image.tmdb.org/t/p/original${bannerMovie.backdrop_path})`
            : "none",
        }}
      >
        <div className="banner-content">
          <h2>{bannerMovie?.title || "Loading..."}</h2>
          <p>{bannerMovie?.overview?.slice(0, 120)}</p>
          <div className="banner-buttons">
            <button>▶ Play</button>
            <button>ℹ More Info</button>
          </div>
        </div>
      </header>
    );
  }
}

export default Banner;
