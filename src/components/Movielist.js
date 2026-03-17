import React, { useState } from 'react'
import Moviecard from './Moviecard'
import Addmovie from './Addmovie'
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'

function Movielist({ movies, text, rating, setMovies,addToFavorites  }) {

  const [show, setShow] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleClose = () => setShow(false);

  const handleShow = (movie) => {
    setSelectedMovie(movie);
    setShow(true);
  };
  const [isFavorite, setIsFavorite] = useState(false);

const toggleFavorite = () => {
  if (selectedMovie) {
    addToFavorites(selectedMovie);
    setIsFavorite(true);
  }
};



  return (
    <div className='columflexadd'>

      <div className='movielist'>

        {movies
          .filter(el =>
            el.name.toLowerCase().includes(text.toLowerCase()) &&
            el.rate >= rating
          )
          .map((el, index) => (
            <Moviecard
              key={index}
              el={el}
              onSelect={handleShow}
            />
          ))
        }

      </div>

      <Addmovie setMovies={setMovies} movies={movies} />

      {/* MODAL */}
      <Modal
        show={show}
        onHide={handleClose}
        size="lg"
        centered dialogClassName="login-modal"
      >
        <div className='modlogin2'>
        <Modal.Header closeButton className="modal-title-custom">
          <Modal.Title style={{ fontSize: "28px",fontWeight:"800",color:"white",paddingBottom:"0" }}>{selectedMovie?.name}</Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">

          {selectedMovie && (
            <iframe
              width="100%"
              height="400"
              src={selectedMovie.trailer}
              title="Trailer"
              frameBorder="0"
              allowFullScreen
            />
          )}

        </Modal.Body>

<Modal.Footer className="modal-foot-custom justify-content-between">

  <p className="fav-text">
    Loved this movie? Add it to your favorites
  </p>

<span
  className={`heart ${isFavorite ? "active" : ""}`}
  onClick={toggleFavorite}
>
  ❤️
</span>


</Modal.Footer>

        </div>
      </Modal>

    </div>
  )
}

export default Movielist
