import React, { useState, useEffect, useRef } from "react";
import Moviecard from "./Moviecard";
import { Link } from "react-router-dom";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

function Genrecarosell({ title, movies, basePath,addToFavorites }) {

  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const visibleCount = 6;
  const totalItems = movies.length;
  const intervalRef = useRef(null);

  const type = title.split(" ")[0].toLowerCase();

  useEffect(() => {
    startAutoSlide();
    return stopAutoSlide;
  }, [index, totalItems]);

  const startAutoSlide = () => {
    stopAutoSlide();
    intervalRef.current = setInterval(handleNext, 5000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % totalItems);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const getVisibleItems = () => {
    let visible = [];
    for (let i = 0; i < visibleCount; i++) {
      visible.push(movies[(index + i) % totalItems]);
    }
    return visible;
  };

  // ✅ modal controls
  const handleShow = (movie) => {
    setSelectedMovie(movie);
    setShow(true);
  };

  const handleClose = () => setShow(false);



    const [isFavorite, setIsFavorite] = useState(false);
  
  const toggleFavorite = () => {
    if (selectedMovie) {
      addToFavorites(selectedMovie);
      setIsFavorite(true);
    }
  };

  return (
    <div className="genre-section">

      <div className="genre-header">
        <h2>{title}</h2>

        <Link to={`${basePath}/${type}`} className="view-all">
          View All →
        </Link>
      </div>

      <div className="carosell-wrapper">
        <button className="nav11 left" onClick={handlePrev}>‹</button>

        <div className="carosell genre-gap">
          {getVisibleItems().map((el, idx) => (
            <Moviecard key={idx} el={el} onSelect={handleShow} />
          ))}
        </div>

        <button className="nav11 right" onClick={handleNext}>›</button>
      </div>

      {/* ✅ MODAL */}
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
  );
}

export default Genrecarosell;
