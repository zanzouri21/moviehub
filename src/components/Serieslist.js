import Moviecard from './Moviecard'
import React, { useState } from 'react'
import Addseries from './Addseries'
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'

function Serieslist({ series, text, rating, setSeries,addToFavoriteser }) {

  const [show, setShow] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState(null);

  const handleClose = () => setShow(false);

  const handleShow = (serie) => {
    setSelectedSeries(serie);
    setShow(true);
  };
  const [isFavorite, setIsFavorite] = useState(false);

const toggleFavorite = () => {
  if (selectedSeries) {
    addToFavoriteser(selectedSeries);
    setIsFavorite(true);
  }
};
  return (
    <div className='columflexadd'>

      <div className='movielist'>

        {series
          .filter(
            (el) =>
              el.name.toLowerCase().includes(text.toLowerCase()) &&
              el.rate >= rating
          )
          .map((el, index) => (
            <Moviecard key={index} el={el} onSelect={handleShow} />
          ))}

      </div>

      <Addseries setSeries={setSeries} series={series} />

      <Modal
        show={show}
        onHide={handleClose}
        size="lg"
        centered dialogClassName="login-modal"
      >
        <div className='modlogin2'>
        <Modal.Header closeButton className="modal-title-custom">
          <Modal.Title style={{ fontSize: "28px",fontWeight:"800",color:"white",paddingBottom:"0" }}>{selectedSeries?.name}</Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-body-custom">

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

export default Serieslist
