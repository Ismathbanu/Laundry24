import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-5 pb-3">
      <Container>
        <Row className="g-4 mb-5">
          <Col lg={4} md={6}>
            <div className="mb-4">
              <h3 className="h4 fw-bold text-white mb-2">24x7 <span style={{ color: 'var(--accent-red)' }}>LAUNDRY</span></h3>
              <p className="opacity-75 mt-3">
                Professional laundry and dry cleaning services at your doorstep. We care for your clothes as much as you do.
              </p>
            </div>
            <div className="d-flex gap-3">
              <a href="#" className="text-white opacity-75 hover-opacity-100">FB</a>
              <a href="#" className="text-white opacity-75 hover-opacity-100">TW</a>
              <a href="#" className="text-white opacity-75 hover-opacity-100">IG</a>
            </div>
          </Col>
          
          <Col lg={2} md={6}>
            <h5 className="fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled opacity-75">
              <li className="mb-2"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/services" className="text-white text-decoration-none">Services</Link></li>
              <li className="mb-2"><Link to="/how-it-works" className="text-white text-decoration-none">How It Works</Link></li>
              <li className="mb-2"><Link to="/pricing" className="text-white text-decoration-none">Pricing</Link></li>
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-4">Services</h5>
            <ul className="list-unstyled opacity-75">
              <li className="mb-2">Wash & Fold</li>
              <li className="mb-2">Wash & Iron</li>
              <li className="mb-2">Steam Press</li>
              <li className="mb-2">Dry Cleaning</li>
              <li className="mb-2">Self Laundry</li>
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-4">Contact Info</h5>
            <ul className="list-unstyled opacity-75">
              <li className="mb-3 d-flex align-items-start">
                <MapPin size={20} className="me-2 mt-1" />
                <span>123 Laundry Lane, Clean City, CC 12345</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <Phone size={20} className="me-2" />
                <span>+91 98765 43210</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <Mail size={20} className="me-2" />
                <span>info@24x7laundry.com</span>
              </li>
            </ul>
          </Col>
        </Row>
        <hr className="opacity-25" />
        <div className="text-center mt-4">
          <p className="small mb-0 opacity-50">&copy; 2026 24x7 Laundry Service. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
