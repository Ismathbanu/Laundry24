import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';

const BookingForm = () => {
  return (
    <section className="section-padding bg-light-blue" id="contact">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold">Book Your Service</h2>
          <p className="text-muted">Fill in the details below and we'll handle the rest.</p>
        </div>
        <div className="bg-white p-4 p-md-5 rounded-lg shadow-lg" style={{ borderRadius: '20px' }}>
          <Form>
            <Row className="g-4">
              <Col lg={6}>
                <h5 className="fw-bold mb-4 border-bottom pb-2">1. Service Details</h5>
                <Row className="g-3">
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Choose Area</Form.Label>
                      <Form.Select className="py-2 px-3 bg-light border-0">
                        <option>Select Area</option>
                        <option>Downtown</option>
                        <option>Suburb A</option>
                        <option>Suburb B</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Choose Service</Form.Label>
                      <Form.Select className="py-2 px-3 bg-light border-0">
                        <option>Select Service</option>
                        <option>Wash & Fold</option>
                        <option>Wash & Iron</option>
                        <option>Dry Cleaning</option>
                        <option>Steam Press</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <h5 className="fw-bold mt-5 mb-4 border-bottom pb-2">2. Schedule</h5>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Pickup Date</Form.Label>
                      <Form.Control type="date" className="py-2 px-3 bg-light border-0" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Pickup Time</Form.Label>
                      <Form.Select className="py-2 px-3 bg-light border-0">
                        <option>Select Slot</option>
                        <option>08:00 AM - 10:00 AM</option>
                        <option>10:00 AM - 12:00 PM</option>
                        <option>02:00 PM - 04:00 PM</option>
                        <option>04:00 PM - 06:00 PM</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Drop Date</Form.Label>
                      <Form.Control type="date" className="py-2 px-3 bg-light border-0" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Drop Time</Form.Label>
                      <Form.Select className="py-2 px-3 bg-light border-0">
                        <option>Select Slot</option>
                        <option>Anytime</option>
                        <option>Morning</option>
                        <option>Evening</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
              </Col>

              <Col lg={6} className="ps-lg-5">
                <h5 className="fw-bold mb-4 border-bottom pb-2">3. Your Information</h5>
                <Row className="g-3">
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Full Name</Form.Label>
                      <Form.Control type="text" placeholder="Enter your name" className="py-2 px-3 bg-light border-0" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Email Address</Form.Label>
                      <Form.Control type="email" placeholder="Enter email" className="py-2 px-3 bg-light border-0" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Phone Number</Form.Label>
                      <Form.Control type="tel" placeholder="Enter phone" className="py-2 px-3 bg-light border-0" />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="fw-medium">Full Address</Form.Label>
                      <Form.Control as="textarea" rows={3} placeholder="Enter your complete address" className="py-2 px-3 bg-light border-0" />
                    </Form.Group>
                  </Col>
                </Row>
                <div className="mt-5 pt-3">
                  <Button className="btn-accent w-100 py-3 fw-bold fs-5 shadow-sm">BOOK NOW</Button>
                </div>
              </Col>
            </Row>
          </Form>
        </div>
      </Container>
    </section>
  );
};

export default BookingForm;
