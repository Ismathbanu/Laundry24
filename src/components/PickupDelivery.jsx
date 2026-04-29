import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Truck, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const PickupDelivery = () => {
  return (
    <section className="section-padding position-relative" style={{ backgroundColor: 'var(--secondary-blue)' }}>
      <Container>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-4 overflow-hidden shadow-lg position-relative"
          style={{ backgroundColor: 'var(--white)', border: '1px solid rgba(11, 60, 140, 0.1)' }}
        >
          {/* Decorative Top Accent */}
          <div style={{ height: '6px', background: 'linear-gradient(90deg, var(--primary-blue) 0%, var(--accent-red) 100%)' }}></div>
          
          <div className="p-4 p-md-5">
            <div className="d-flex align-items-center mb-5 border-bottom pb-4">
              <div className="bg-primary rounded-circle p-3 me-3 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '60px', height: '60px' }}>
                <AlertCircle size={30} className="text-white" />
              </div>
              <div>
                <h2 className="display-6 fw-bold mb-0" style={{ color: 'var(--primary-blue)' }}>Important Notes</h2>
                <p className="text-muted mb-0 mt-1 fs-5">Please keep these in mind while booking your service.</p>
              </div>
            </div>
            
            <Row className="g-4 g-md-5">
              <Col md={6}>
                <motion.div 
                  whileHover={{ scale: 1.02, translateY: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="d-flex flex-column flex-sm-row p-4 rounded-4 h-100"
                  style={{ backgroundColor: 'rgba(230, 57, 70, 0.05)', border: '1px solid rgba(230, 57, 70, 0.1)' }}
                >
                  <div className="me-sm-4 mb-3 mb-sm-0 mt-1 flex-shrink-0">
                    <div className="rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '55px', height: '55px', backgroundColor: 'var(--white)', color: 'var(--accent-red)' }}>
                      <Zap size={26} />
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: 'var(--primary-blue)' }}>Express Service</h4>
                    <p className="text-muted mb-3 fs-6">Need it urgently? Get your clothes ready within <strong className="text-dark">5 hours</strong>.</p>
                    <div className="d-inline-block px-3 py-2 rounded-3 shadow-sm" style={{ backgroundColor: 'var(--accent-red)', color: 'white', fontSize: '0.85rem', fontWeight: '600' }}>
                      Applicable at 2× charges
                    </div>
                  </div>
                </motion.div>
              </Col>
              
              <Col md={6}>
                <motion.div 
                  whileHover={{ scale: 1.02, translateY: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="d-flex flex-column flex-sm-row p-4 rounded-4 h-100"
                  style={{ backgroundColor: 'rgba(11, 60, 140, 0.05)', border: '1px solid rgba(11, 60, 140, 0.1)' }}
                >
                  <div className="me-sm-4 mb-3 mb-sm-0 mt-1 flex-shrink-0">
                    <div className="rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '55px', height: '55px', backgroundColor: 'var(--white)', color: 'var(--primary-blue)' }}>
                      <Truck size={26} />
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: 'var(--primary-blue)' }}>Free Delivery</h4>
                    <p className="text-muted mb-3 fs-6">Enjoy the convenience of door-to-door pickup & delivery without extra cost.</p>
                    <div className="d-inline-block px-3 py-2 rounded-3 shadow-sm" style={{ backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '0.85rem', fontWeight: '600' }}>
                      Free on orders above ₹350
                    </div>
                  </div>
                </motion.div>
              </Col>
            </Row>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default PickupDelivery;

