import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section className="bg-light-blue section-padding position-relative overflow-hidden" id="home">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="display-4 mb-3" style={{ lineHeight: '1.2' }}>
                Fresh Clothes.<br />
                <span style={{ color: 'var(--accent-red)' }}>Fast Life.</span>
              </h1>
              <p className="lead text-muted mb-4 fs-5">
                Professional laundry services available 24x7 with express delivery in just 5 hours.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button className="btn-accent px-4 py-3 fs-6">Book Pickup Now</Button>
                <Button className="btn-secondary-custom px-4 py-3 fs-6">View Services</Button>
              </div>
            </motion.div>
          </Col>
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <img src={heroImg} alt="Laundry Illustration" className="img-fluid" style={{ maxHeight: '500px' }} />
            </motion.div>
          </Col>
        </Row>
      </Container>
      
      {/* Decorative background circle */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: '400px',
        height: '400px',
        background: 'rgba(11, 60, 140, 0.05)',
        borderRadius: '50%',
        zIndex: 0
      }}></div>
    </section>
  );
};

export default Hero;
