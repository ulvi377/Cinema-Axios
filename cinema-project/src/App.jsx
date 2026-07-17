import React, { useState } from 'react';
import { MovieProvider } from './context/MovieContext';
import MovieList from './components/MovieList';
import CreateMovie from './components/CreateMovie';
import './App.css';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <MovieProvider>
      <div className="app-container">
        
        <MovieList />

        
        <div className="footer-action">
          <button className="create-btn" onClick={() => setIsFormOpen(true)}>
            CREATE NEW MOVIE
          </button>
        </div>

        
        {isFormOpen && <CreateMovie onClose={() => setIsFormOpen(false)} />}
      </div>
    </MovieProvider>
  );
}

export default App;