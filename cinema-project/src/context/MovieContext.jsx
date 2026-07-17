import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const MovieContext = createContext();

const API_URL = 'http://localhost:3000/movies';

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);

  const fetchMovies = async () => {
    try {
      const response = await axios.get(API_URL);
      setMovies(response.data);
    } catch (error) {
      console.error("Xəta baş verdi:", error);
    }
  };

  const addMovie = async (newMovie) => {
    try {
      const response = await axios.post(API_URL, newMovie);
      setMovies([...movies, response.data]);
    } catch (error) {
      console.error("Xəta baş verdi:", error);
    }
  };

  const deleteMovie = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMovies(movies.filter(movie => movie.id !== id));
    } catch (error) {
      console.error("Xəta baş verdi:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <MovieContext.Provider value={{ movies, addMovie, deleteMovie }}>
      {children}
    </MovieContext.Provider>
  );
};