import React, { Component } from "react";
import "./MovieCard.css";

class MovieCard extends Component {
  render() {
    const { movie } = this.props;
    const imageUrl = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://via.placeholder.com/200x300?text=No+Image";

    return (
      <div className="movie-card">
        <img src={imageUrl} alt={movie.title} />
        <h4>{movie.title}</h4>
        <p>⭐ {movie.vote_average}</p>
      </div>
    );
  }
}

export default MovieCard;
