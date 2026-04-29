import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import selfImg from '../assets/self_laundry.png';

const SelfLaundry = () => {
  return (
    <section className="section-padding">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src={selfImg} 
                alt="Self Laundry Interior" 
                className="img-fluid rounded-lg shadow-lg" 
                style={{ borderRadius: '20px' }}
              />
            </motion.div>
          </Col>
          <Col lg={6} className="ps-lg-5">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h6 className="text-accent fw-bold text-uppercase mb-3" style={{ color: 'var(--accent-red)' }}>Self Laundry – Wash It Your Way</h6>
              <h2 className="display-6 fw-bold mb-4">Walk In. Wash. Done.</h2>
              <p className="text-muted mb-4 fs-5">
                Walk in and use our modern machines. Fast, affordable, and perfect for quick loads.
              </p>
              <div className="mb-4">
                <span className="fs-3 fw-bold" style={{ color: 'var(--primary-blue)' }}>Starting at ₹490</span>
                <span className="text-muted ms-2 fs-5">(Up to 8kg)</span>
              </div>
              <Button className="btn-primary px-4 py-3">Locate Nearest Center</Button>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SelfLaundry;
