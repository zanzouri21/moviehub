import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function Addmovie({setMovies, movies }) {
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

    const [newmovie, setnewmovie] = useState({
      name: "",
      purl: "",
      descrip: "",
      rate: "",
      duration: "",
    type: ""

    });

    const handleadd=()=>{
        setMovies([...movies,newmovie])
    }
  return (
    <div>
<div className='text-buttadd'>
  <div className="add-left">
    <p className="add-text">
      have a movie? Don’t keep it to yourself.
    </p>
    <span className="add-subtext">
      Share your favorite and help others discover it.
    </span>
  </div>

  <button className='signup cinematic-btn' onClick={handleShow}>
    Share Movie
  </button>
</div>


      <Modal size='lg' show={show} onHide={handleClose} centered dialogClassName="login-modal">

                <div className='modlogin'>
        <div className='left'>     
  <img src='/hero.png'/>
        </div>

        <div className='right11'>
        <Modal.Header className="modal-title-custom" closeButton>
<Modal.Title style={{ fontSize: "27px",fontWeight:"800" }}>Add Your Masterpiece</Modal.Title>
        </Modal.Header>
        <Modal.Body className="modal-body-custom">

    <Form>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="Movie name" onChange={(e)=>setnewmovie({...newmovie, name:e.target.value})} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Label>Source of image</Form.Label>
        <Form.Control type="text" placeholder="Get the link of image"  onChange={(e)=>setnewmovie({...newmovie, purl:e.target.value})}/>
      </Form.Group>
            <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Descriptaion</Form.Label>
        <Form.Control type="text" placeholder="Write here the description" onChange={(e)=>setnewmovie({...newmovie, descrip:e.target.value})}/>
      </Form.Group>
            <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Rating</Form.Label>
        <Form.Control type="text" placeholder="Rate your movie from 1 to 5" onChange={(e)=>setnewmovie({...newmovie, rate:e.target.value})}/>
      </Form.Group>
            <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Duration</Form.Label>
        <Form.Control type="text" placeholder="Duration of Movie" onChange={(e)=>setnewmovie({...newmovie, duration:e.target.value})}/>
      </Form.Group>

      
                                <Form.Group className="mb-3" controlId="formGroupDuration">
                  <Form.Label>Type</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="type of Serie" 
                    onChange={(e)=>setnewmovie({...newmovie, type:e.target.value})}
                  />
                </Form.Group>
    </Form>


        </Modal.Body>
        <Modal.Footer className="modal-foot-custom">
            <button className='loggin' onClick={handleClose}>
             Close
            </button>
            
    
            <button className='signup' onClick={()=>{handleadd();handleClose()}}>
             Save Changes
            </button>
        </Modal.Footer>
        </div>
        </div>

      </Modal>


    </div>
  )
}

export default Addmovie