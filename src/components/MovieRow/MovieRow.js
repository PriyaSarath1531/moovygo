import React, { Component } from "react";
import MovieCard from "../MovieCard/MovieCard.js";
import "./MovieRow.css";

class MovieRow extends Component {
  state = { movies: [] };

  async componentDidMount() {
    const res = await fetch(this.props.url);
    const data = await res.json();
    this.setState({ movies: data.results });
  }

  render() {
    const { title } = this.props;
    const { movies } = this.state;

    return (
      <div className="movie-row">
        <h2>{title}</h2>
        <div className="movie-scroll">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    );
  }
}

export default MovieRow;
