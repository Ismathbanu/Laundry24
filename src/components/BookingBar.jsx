import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { MapPin, ShoppingBag, Calendar } from 'lucide-react';

const BookingBar = () => {
  return (
    <div className="sticky-booking-bar container">
      <Form className="px-3 px-md-4">
        <Row className="align-items-center g-3">
          <Col md={3}>
            <div className="d-flex align-items-center">
              <MapPin size={20} className="text-primary me-2" />
              <Form.Select className="border-0 shadow-none">
                <option>Choose Area</option>
                <option>Downtown</option>
                <option>Suburb A</option>
                <option>Suburb B</option>
              </Form.Select>
            </div>
          </Col>
          <Col md={3} className="border-start-md">
            <div className="d-flex align-items-center ps-md-3">
              <ShoppingBag size={20} className="text-primary me-2" />
              <Form.Select className="border-0 shadow-none">
                <option>Choose Service</option>
                <option>Wash & Fold</option>
                <option>Wash & Iron</option>
                <option>Dry Cleaning</option>
                <option>Steam Press</option>
              </Form.Select>
            </div>
          </Col>
          <Col md={3} className="border-start-md">
            <div className="d-flex align-items-center ps-md-3">
              <Calendar size={20} className="text-primary me-2" />
              <Form.Control 
                type="date" 
                className="border-0 shadow-none" 
              />
            </div>
          </Col>
          <Col md={3} className="ps-md-3">
            <Button className="btn-accent w-100 py-3">Book Pickup</Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default BookingBar;
