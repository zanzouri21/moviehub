import React, { useState, useEffect } from "react";
import Genrecarosell from "./Genrecarosell";
import Trendmoviescards from "./Trendmoviescards";
import { useParams } from "react-router-dom";
import Moviecard from "./Moviecard";
import Modal from "react-bootstrap/Modal";

function Series({ series, trend }) {
  const { type } = useParams();

  const actionSeries = series.filter(el => el.type === "action");
  const comedySeries = series.filter(el => el.type === "comedie");
  const horrorSeries = series.filter(el => el.type === "horror");

  const filteredSeries = type
    ? series.filter(el => el.type === type)
    : series;

  const [selectedSeries, setSelectedSeries] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false); // state modal

  useEffect(() => {
    const firstSeries = trend?.find((el) => el.genre === "serie");
    if (firstSeries) {
      setSelectedSeries(firstSeries);
    }
  }, [trend]);

  const handleCloseTrailer = () => setShowTrailer(false);
  const handleShowTrailer = () => setShowTrailer(true);

  return (
    <div>

      {/* Hero يظهر فقط في /series */}
      {!type && selectedSeries && (
        <div className="selected-movie-container">
          <div
            className="background-image"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.9) 100%), url(${selectedSeries.imag})`
            }}
          ></div>

          <div className="selected-info">
            <h1>{selectedSeries.name}</h1>
            <p className="meta">
              ⭐ {selectedSeries.rate} • {selectedSeries.type}
            </p>
            <p className="description">{selectedSeries.descrip}</p>

            <button className="loggin" onClick={handleShowTrailer}>
              Watch Trailer
            </button>

            <Modal
              show={showTrailer}
              size="lg"
              centered
              onHide={handleCloseTrailer}
            >
              <Modal.Header closeButton>
                <Modal.Title>{selectedSeries?.name}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {selectedSeries && (
                  <iframe
                    width="100%"
                    height="400"
                    src={selectedSeries.trailer}
                    title="Trailer"
                    frameBorder="0"
                    allowFullScreen
                  />
                )}
              </Modal.Body>
            </Modal>

          </div>

          <div className="moviell">
            {trend
              .filter((el) => el.genre === "serie")
              .map((el, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedSeries(el)}
                  className={selectedSeries?.name === el.name ? "movie-selected" : ""}
                >
                  <Trendmoviescards el={el} />
                </div>
              ))}
          </div>

        </div>
      )}

      {type ? (
        <div className="movies-type-page">
          <h1 className="type-title" style={{marginTop:"120px",marginLeft:"131px",marginBottom:"50px",color:"white"}}>
            {type.toUpperCase()} SERIES
          </h1>

          <div className='movielist'>
            {filteredSeries.map((el, index) => (
              <Moviecard key={index} el={el} />
            ))}
          </div>
        </div>
      ) : (
        <div className="movies-page">
          <Genrecarosell title="Action Series" movies={actionSeries} basePath="/series"/>
          <Genrecarosell title="Comedy Series" movies={comedySeries} basePath="/series"/>
          <Genrecarosell title="Horror Series" movies={horrorSeries} basePath="/series"/>
        </div>
      )}
    </div>
  );
}

export default Series;
