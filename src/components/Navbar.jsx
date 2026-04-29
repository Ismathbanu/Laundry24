import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm py-2" style={{ background: 'linear-gradient(90deg, var(--primary-blue) 0%, #1a56be 100%)' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <div className="bg-white px-3 py-1 rounded-pill d-flex align-items-center shadow-sm">
            <span style={{ color: 'var(--primary-blue)', fontWeight: '800', fontSize: '1.4rem' }}>24x7</span>
            <span style={{ color: 'var(--accent-red)', fontWeight: '800', fontSize: '1.4rem', marginLeft: '5px' }}>LAUNDRY</span>
          </div>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 bg-white" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="text-white fw-medium mx-2 hover-opacity">Home</Nav.Link>
            <Nav.Link as={Link} to="/services" className="text-white fw-medium mx-2 hover-opacity">Services</Nav.Link>
            <Nav.Link as={Link} to="/how-it-works" className="text-white fw-medium mx-2 hover-opacity">How It Works</Nav.Link>
            <Nav.Link as={Link} to="/pricing" className="text-white fw-medium mx-2 hover-opacity">Pricing</Nav.Link>
            <Nav.Link as={Link} to="/self-laundry" className="text-white fw-medium mx-2 hover-opacity">Self Laundry</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="btn btn-light ms-lg-3 px-4 py-2 fw-bold text-primary shadow-sm mt-3 mt-lg-0">Book Now</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
