import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';

const MovieCard = ({ movie }) => {
  const { deleteMovie } = useContext(MovieContext);

  return (
    <div className="movie-card">
      <div className="video-container">
        <iframe src={movie.trailerUrl} title={movie.name} frameBorder="0" allowFullScreen></iframe>
      </div>
      <div className="movie-info">
        <h3>{movie.name}</h3>
        <p>{movie.description}</p>
      </div>
      <button className="delete-btn" onClick={() => deleteMovie(movie.id)}>X</button>
    </div>
  );
};

export default MovieCard;