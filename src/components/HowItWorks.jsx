import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { CalendarCheck, Waves, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <CalendarCheck size={40} />,
    title: "Schedule Pickup",
    desc: "Choose your convenient time via website or app."
  },
  {
    icon: <Waves size={40} />,
    title: "We Clean",
    desc: "Our professionals handle your clothes with care."
  },
  {
    icon: <Truck size={40} />,
    title: "We Deliver",
    desc: "Fresh, clean clothes delivered back to your doorstep."
  }
];

const HowItWorks = () => {
  return (
    <section className="section-padding bg-light-blue" id="how-it-works">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-4">How It Works</h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--accent-red)', margin: '0 auto' }}></div>
        </div>
        <Row className="text-center position-relative">
          {/* Connector Line for Desktop */}
          <div className="d-none d-lg-block" style={{
            position: 'absolute',
            top: '30%',
            left: '15%',
            right: '15%',
            height: '2px',
            borderTop: '2px dashed #0B3C8C',
            opacity: 0.2,
            zIndex: 0
          }}></div>
          
          {steps.map((step, index) => (
            <Col key={index} lg={4} className="mb-4 mb-lg-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="position-relative z-1"
              >
                <div className="mx-auto mb-4" style={{
                  width: '100px',
                  height: '100px',
                  backgroundColor: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary-blue)',
                  boxShadow: 'var(--shadow-md)',
                  border: '2px solid var(--secondary-blue)'
                }}>
                  {step.icon}
                </div>
                <h4 className="h5 fw-bold mb-3">{step.title}</h4>
                <p className="text-muted px-md-5">{step.desc}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default HowItWorks;
