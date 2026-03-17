import React, { useState, useEffect } from "react";
import Genrecarosell from "./Genrecarosell";
import Trendmoviescards from "./Trendmoviescards";
import Moviecard from "./Moviecard";
import { useParams } from "react-router-dom";
import Modal from "react-bootstrap/Modal";


function Movies({ movies, trend,addToFavorites }) {
  const { type } = useParams();

  const actionMovies = movies.filter(el => el.type === "action");
  const comedyMovies = movies.filter(el => el.type === "comedie");
  const horrorMovies = movies.filter(el => el.type === "horror");

  const filteredMovies = type
    ? movies.filter((el) => el.type === type)
    : movies;

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false); 
  const [isFavorite, setIsFavorite] = useState(false); 

  const toggleFavorite = () => setIsFavorite(!isFavorite);

  useEffect(() => {
    const firstMovie = trend?.find((el) => el.genre === "film");
    if (firstMovie) setSelectedMovie(firstMovie);
  }, [trend]);

  const handleCloseTrailer = () => setShowTrailer(false);
  const handleShowTrailer = () => setShowTrailer(true);

  return (
    <div>
      {!type && selectedMovie && (
        <div className="selected-movie-container">
          <div
            className="background-image"
            style={{ backgroundImage: `url(${selectedMovie.imag})` }}
          ></div>

          <div className="selected-info">
            <h1>{selectedMovie.name}</h1>
            <p className="meta">
              ⭐ {selectedMovie.rate} • {selectedMovie.type}
            </p>
            <p className="description">{selectedMovie.descrip}</p>

            {/* Button to open trailer modal */}
            <button className='loggin' onClick={handleShowTrailer}>
              Watch Trailer
            </button>

            {/* Trailer Modal */}
            <Modal
              show={showTrailer}
              size="lg"
              centered
              dialogClassName="login-modal"
              onHide={handleCloseTrailer}
            >
              <div className='modlogin2'>
                <Modal.Header closeButton className="modal-title-custom">
                  <Modal.Title style={{ fontSize: "28px", fontWeight:"800", color:"white" }}>
                    {selectedMovie?.name}
                  </Modal.Title>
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

          <div className="moviell">
            {trend
              .filter((el) => el.genre === "film")
              .map((el, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedMovie(el)}
                  className={selectedMovie?.name === el.name ? "movie-selected" : ""}
                >
                  <Trendmoviescards el={el} />
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TYPE (action / comedy / horror) */}
      {type ? (
        <div className="movies-type-page">
          <h1 className="type-title" style={{marginTop:"120px",marginLeft:"131px",marginBottom:"50px",color:"white"}}>
            {type.toUpperCase()} MOVIES
          </h1>

          <div className='movielist'>
            {filteredMovies.map((el, index) => (
              <Moviecard key={index} el={el} onSelect={() => setSelectedMovie(el)} />
            ))}
          </div>
        </div>
      ) : (
        <div className="movies-page">
          <Genrecarosell title="Action Movies" movies={actionMovies} basePath="/movies"/>
          <Genrecarosell title="Comedy Movies" movies={comedyMovies} basePath="/movies"/>
          <Genrecarosell title="Horror Movies" movies={horrorMovies} basePath="/movies"/>
        </div>
      )}
    </div>
  );
}

export default Movies;
