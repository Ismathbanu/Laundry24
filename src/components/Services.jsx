import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Shirt, Wind, Layers, Sparkles, UserCheck, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Layers size={48} strokeWidth={1.5} />,
    title: "Wash & Fold",
    desc: "Perfect for daily wear. Clothes are washed, dried, and neatly folded with premium care."
  },
  {
    icon: <Shirt size={48} strokeWidth={1.5} />,
    title: "Wash & Iron",
    desc: "Clothes are washed, dried, and professionally ironed for a crisp, fresh look."
  },
  {
    icon: <Wind size={48} strokeWidth={1.5} />,
    title: "Steam Press",
    desc: "Gentle pressing for wrinkle-free clothes, ideal for formal wear and delicate fabrics."
  },
  {
    icon: <Sparkles size={48} strokeWidth={1.5} />,
    title: "Dry Cleaning",
    desc: "Special care for delicate and premium garments using advanced eco-friendly solvents."
  },
  {
    icon: <UserCheck size={48} strokeWidth={1.5} />,
    title: "Self Laundry",
    desc: "Walk in and use our state-of-the-art modern machines yourself. Fast, clean and affordable."
  }
];

const Services = () => {
  return (
    <section id="services" style={{ backgroundColor: '#0B3C8C', paddingBottom: '100px' }}>

      
      <Container>
        <div className="text-center mb-5 pb-3">
          <motion.h6 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-uppercase fw-bold mb-3" 
            style={{ color: 'var(--white)', letterSpacing: '3px' }}
          >
            What We Offer
          </motion.h6>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="display-4 fw-bold mb-4"
            style={{ color: 'var(--white)' }}
          >
            Laundry Perfection.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ width: '80px', height: '4px', backgroundColor: 'var(--accent-red)', margin: '0 auto' }}
          />
        </div>
        
        <Row className="g-4 justify-content-center">
          {services.map((item, index) => (
            <Col key={index} lg={4} md={6}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-100 p-5 rounded-4 d-flex flex-column"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--white)';
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
                  
                  const icon = e.currentTarget.querySelector('.service-icon');
                  icon.style.color = 'var(--primary-blue)';
                  icon.style.transform = 'scale(1.1) rotate(-5deg)';
                  
                  const title = e.currentTarget.querySelector('.service-title');
                  title.style.color = 'var(--primary-blue)';
                  
                  const desc = e.currentTarget.querySelector('.service-desc');
                  desc.style.color = 'var(--text-muted)';
                  
                  const link = e.currentTarget.querySelector('.service-link');
                  link.style.color = 'var(--accent-red)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  
                  const icon = e.currentTarget.querySelector('.service-icon');
                  icon.style.color = 'var(--white)';
                  icon.style.transform = 'scale(1) rotate(0deg)';
                  
                  const title = e.currentTarget.querySelector('.service-title');
                  title.style.color = 'var(--white)';
                  
                  const desc = e.currentTarget.querySelector('.service-desc');
                  desc.style.color = 'rgba(255, 255, 255, 0.7)';
                  
                  const link = e.currentTarget.querySelector('.service-link');
                  link.style.color = 'var(--white)';
                }}
              >
                <div className="service-icon mb-4" style={{ color: 'var(--white)', transition: 'all 0.4s ease', display: 'inline-block' }}>
                  {item.icon}
                </div>
                <h4 className="service-title h4 fw-bold mb-3" style={{ color: 'var(--white)', transition: 'all 0.4s ease' }}>
                  {item.title}
                </h4>
                <p className="service-desc mb-4" style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1rem', lineHeight: '1.6', transition: 'all 0.4s ease', flexGrow: 1 }}>
                  {item.desc}
                </p>
                <div className="mt-auto pt-3 border-top border-light border-opacity-10">
                  <span className="service-link fw-semibold d-inline-flex align-items-center" style={{ color: 'var(--white)', transition: 'all 0.4s ease', fontSize: '0.95rem' }}>
                    Explore Details <ArrowRight size={18} className="ms-2" />
                  </span>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Services;
