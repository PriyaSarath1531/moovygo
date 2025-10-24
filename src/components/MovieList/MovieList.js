// ...existing code...
import React, { Component } from "react";
import MovieRow from "../MovieRow/MovieRow.js"; // <-- fixed path
// ...existing code...
class MovieList extends Component {
  render() {
    const apiKey = "b823a477ba13ee6b5e96eacd55adfbb1";

    const categories = [
      { title: "Now Playing", url: `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}` },
      { title: "Popular", url: `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}` },
      { title: "Top Rated", url: `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}` },
      { title: "Upcoming", url: `https://api.themoviedb.org/3/movie/upcoming?api_key=${apiKey}` },
    ];

    return (
      <div className="movie-list">
        {categories.map((cat) => (
          <MovieRow key={cat.title} title={cat.title} url={cat.url} />
        ))}
      </div>
    );
  }
}

export default MovieList;
// ...existing code...