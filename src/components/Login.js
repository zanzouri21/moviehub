import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

function Login() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  const handleCloseLogin = () => setShowLogin(false);
  const handleShowLogin = () => setShowLogin(true);

  const handleCloseSignUp = () => setShowSignUp(false);
  const handleShowSignUp = () => setShowSignUp(true);

  return (
    <div>
      <button className='loggin' onClick={handleShowLogin}>
        Join Now
      </button>

      {/* Login Modal */}
      <Modal size='lg' show={showLogin} onHide={handleCloseLogin} centered dialogClassName="login-modal">
        <div className='modlogin'>
          <div className='left'>     
            <img src='/hero.png'/>
          </div>

          <div className='right'>
            <Modal.Header className="modal-title-custom" closeButton>
              <Modal.Title style={{ fontSize: "28px",fontWeight:"800" }}>Access Your World</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3" controlId="formGroupEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGroupPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>
                <p style={{ fontSize: "13px", opacity: "0.8" }}>
                  Don't have an account?{' '}
                  <span style={{ color: "blue", cursor: "pointer" }} onClick={() => {
                    handleCloseLogin();
                    handleShowSignUp();
                  }}>
                    Sign up here
                  </span>
                </p>
              </Form>
            </Modal.Body>
            <Modal.Footer className="modal-foot-custom">
              <button className='signup' onClick={handleCloseLogin}>
                Login
              </button>
            </Modal.Footer>
          </div>
        </div>
      </Modal>

      {/* Sign Up Modal */}
      <Modal size='lg' show={showSignUp} onHide={handleCloseSignUp} centered dialogClassName="login-modal">
        <div className='modlogin'>
          <div className='right'>
            <Modal.Header className="modal-title-custom" closeButton>
              <Modal.Title style={{ fontSize: "28px", fontWeight:"800" }}>Start Your Journey</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3" controlId="formGroupName">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGroupEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGroupPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>
                <p style={{ fontSize:"13px", opacity:"0.8" }}>
                  By signing up, you agree to our Terms & Privacy Policy.
                </p>
              </Form>
            </Modal.Body>
            <Modal.Footer className="modal-foot-custom">
              <button className='signup' onClick={handleCloseSignUp}>
                Sign up
              </button>
            </Modal.Footer>
          </div>

          <div className='left'>     
            <img src='/hero.png'/>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Login;
