import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

function Addseries({ setSeries, series }) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [newSeries, setNewSeries] = useState({
    name: "",
    purl: "",
    descrip: "",
    rate: "",
    duration: "",
    type: ""
  });

  const handleAdd = () => {
    setSeries([...series, newSeries]);
  };

  return (
    <div>
      <div className='text-buttadd'>
        <div className="add-left">
          <p className="add-text">
            have a serie? Don’t keep it to yourself.
          </p>
          <span className="add-subtext">
            Share your favorite and help others discover it.
          </span>
        </div>

        <button className='signup cinematic-btn' onClick={handleShow}>
          Share Series
        </button>
      </div>

      <Modal size='lg' show={show} onHide={handleClose} centered dialogClassName="login-modal">

        <div className='modlogin'>
          <div className='left'>     
            <img src='/hero.png' alt="hero"/>
          </div>

          <div className='right11'>
            <Modal.Header className="modal-title-custom" closeButton>
              <Modal.Title style={{ fontSize: "27px", fontWeight:"800" }}>
                Add Your Series Masterpiece
              </Modal.Title>
            </Modal.Header>
            <Modal.Body className="modal-body-custom">

              <Form>
                <Form.Group className="mb-3" controlId="formGroupName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Series name" 
                    onChange={(e)=>setNewSeries({...newSeries, name:e.target.value})} 
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formGroupImage">
                  <Form.Label>Source of image</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Get the link of poster"  
                    onChange={(e)=>setNewSeries({...newSeries, purl:e.target.value})}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formGroupDescription">
                  <Form.Label>Description</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Write here the description" 
                    onChange={(e)=>setNewSeries({...newSeries, descrip:e.target.value})}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formGroupRating">
                  <Form.Label>Rating</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Rate your series from 1 to 5" 
                    onChange={(e)=>setNewSeries({...newSeries, rate:e.target.value})}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formGroupDuration">
                  <Form.Label>Seasons</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="How many seasons" 
                    onChange={(e)=>setNewSeries({...newSeries, duration:e.target.value})}
                  />
                </Form.Group>

                                <Form.Group className="mb-3" controlId="formGroupDuration">
                  <Form.Label>Type</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="type of Serie" 
                    onChange={(e)=>setNewSeries({...newSeries, type:e.target.value})}
                  />
                </Form.Group>
              </Form>

            </Modal.Body>

            <Modal.Footer className="modal-foot-custom">
              <button className='loggin' onClick={handleClose}>
                Close
              </button>
              <button className='signup' onClick={()=>{handleAdd(); handleClose()}}>
                Save Changes
              </button>
            </Modal.Footer>
          </div>
        </div>

      </Modal>
    </div>
  )
}

export default Addseries
