import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ShieldCheck, HeartHandshake, Clock, Sparkle } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <ShieldCheck size={30} />,
    title: "Hygienic Cleaning",
    desc: "We use high-quality detergents and maintain strict hygiene standards."
  },
  {
    icon: <HeartHandshake size={30} />,
    title: "Safe & Reliable",
    desc: "Your premium fabrics are safe with our experienced professionals."
  },
  {
    icon: <Clock size={30} />,
    title: "On-Time Pickup & Delivery",
    desc: "Reliable pickup and delivery within the promised timeframe."
  },
  {
    icon: <Sparkle size={30} />,
    title: "Premium Finish",
    desc: "Neat folding and professional pressing for every garment."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="text-center mb-5">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="display-6 fw-bold mb-3 gradient-text"
          >
            Why Choose Us
          </motion.h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            We combine state-of-the-art technology with professional care to deliver unmatched laundry results.
          </p>
        </div>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col key={index} md={6} lg={3}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 text-center h-100 rounded-lg shadow-hover"
                style={{ 
                  backgroundColor: 'white', 
                  border: '1px solid rgba(0,0,0,0.05)',
                  transition: 'all 0.3s ease' 
                }}
              >
                <div className="mx-auto mb-4" style={{
                  width: '64px',
                  height: '64px',
                  backgroundColor: 'var(--secondary-blue)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary-blue)',
                  boxShadow: 'inset 0 0 10px rgba(11, 60, 140, 0.05)'
                }}>
                  {feature.icon}
                </div>
                <h5 className="fw-bold mb-3" style={{ color: 'var(--primary-blue)' }}>{feature.title}</h5>
                <p className="text-muted small mb-0">{feature.desc}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
