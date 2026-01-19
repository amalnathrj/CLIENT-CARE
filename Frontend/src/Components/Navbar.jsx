import React, { useState } from 'react'
import Icon from '../assets/Icon.png'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { Link, useNavigate } from 'react-router-dom';



const Navbar = () => {
  const [show, setShow] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    // 👉 replace this with your logout logic
    alert("Logged out!");
    navigate('/Login');
  };

  return (
    <>
      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#5b5b5bff", color: "white" }}>
          <Modal.Title>Create New Ticket</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ backgroundColor: "#4f4f4fff", color: "white" }}>
          <Form>
            {/* Subject Dropdown */}
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Enter Your Subject</Form.Label>
              <Form.Select
                style={{
                  backgroundColor: "#8a8a8aff",
                  color: "white",
                  border: "1px solid #7c7c7cff",
                }}
                defaultValue=""
              >
                <option value="" disabled>Select a subject</option>
                <option value="technical">Technical Issue</option>
                <option value="non">Non Technical Issue</option>

                <option value="other">Other</option>
              </Form.Select>
            </Form.Group>

            {/* Issue Description */}
            <Form.Group className="mb-3">
              <Form.Label>Please Brief The Issue</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                style={{
                  backgroundColor: "#787878ff",
                  color: "white",
                  border: "1px solid #4d4d4dff",
                }}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer style={{ backgroundColor: "#494949ff" }}>
          <Button variant="outline-light" onClick={handleClose}>Close</Button>
          <Button variant="outline-warning" onClick={handleClose}>Create Ticket</Button>
        </Modal.Footer>
      </Modal>

      {/* Navbar */}
      <div style={{ backgroundColor: "#21242aff" }} className=' d-flex   '>
        <li className='mt-4'>
          <ul className='d-flex'>
            <Link to={'/'} ><img src={Icon} alt="" style={{ height: "40px" }} /></Link>
            <Link style={{ textDecoration: "none" }} to={'/'}> <h1 style={{ color: "#06508d", letterSpacing: "5px", fontSize: "20px", marginTop: "7px" }}>
              LIENT <span style={{ color: "#ecc33e" }}>CARE</span>
            </h1>
            </Link>
            <div style={{ marginLeft: "700px", position: "relative" }}>
              <button onClick={handleShow} style={{ backgroundColor: "transparent", fontSize: "12px" }} className='btn btn-warning text-light btn-outline'> + Create New Ticket</button>

              <button style={{ backgroundColor: "transparent", fontSize: "12px", marginLeft: "20px" }} className='btn btn-warning text-light btn-outline'>
                <i className="fa-solid fa-bars"></i>
              </button>

              <button style={{ backgroundColor: "transparent", fontSize: "12px", marginLeft: "20px" }} className='btn btn-warning text-light btn-outline'>
                <i className="fa-solid fa-message"></i>
              </button>

              {/* Welcome with Logout toggle */}
              <div style={{ display: "inline-block", position: "relative" }}>
                <button
                  style={{ backgroundColor: "transparent", fontSize: "12px", marginLeft: "20px" }}
                  className='btn btn-warning text-light btn-outline'
                  onClick={() => setShowLogout(!showLogout)}
                >
                  Welcome : Amal Nath RJ <i className="fa-solid fa-angle-down"></i>
                </button>

                {showLogout && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      background: "#b30e0eff",
                      color: "white",
                      padding: "8px 12px",
                      borderRadius: "4px",
                      marginTop: "5px",
                      cursor: "pointer",
                      zIndex: 10
                    }}
                    onClick={handleLogout}
                  >
                    Logout <i className="fa-solid fa-right-from-bracket"></i>
                  </div>
                )}
              </div>
            </div>
          </ul>
        </li>
      </div>
    </>
  )
}

export default Navbar
