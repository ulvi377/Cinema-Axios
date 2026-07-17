import React, { useState, useContext } from 'react';
import { MovieContext } from '../context/MovieContext';

const CreateMovie = ({ onClose }) => {
  const { addMovie } = useContext(MovieContext);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [trailerUrl, setTrailerUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !description || !trailerUrl) return alert("Bütün xanaları doldurun!");
    
    addMovie({ name, description, trailerUrl });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="form-container">
        <h2>Create New Movie</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
          <input type="text" placeholder="Trailer Embed URL" value={trailerUrl} onChange={e => setTrailerUrl(e.target.value)} />
          <div className="form-actions">
            <button type="submit" className="submit-btn">Save</button>
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMovie;