import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Clock, Tag, Settings, Zap, CheckCircle, FastForward, Package, Info } from 'lucide-react';
import SelfLaundry from '../components/SelfLaundry';
import bannerImg from '../assets/self_laundry.png';

const SelfLaundryPage = () => {
  return (
    <div>
      <div 
        className="position-relative"
        style={{
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px'
        }}
      >
        <div className="banner-overlay">
          <h1 className="display-4 fw-bold text-white text-center" style={{ textShadow: '2px 4px 10px rgba(0,0,0,0.3)' }}>
            Self Laundry
          </h1>
        </div>
      </div>
      
      <div className="py-5 bg-white">
        {/* Intro Section (Reusable Simple Component) */}
        <SelfLaundry />

        <Container className="pb-5">
          {/* Why Self Laundry? Section */}
          <div className="my-5">
            <div className="text-center mb-5">
              <h2 className="display-6 fw-bold gradient-text">Why Self Laundry?</h2>
              <p className="text-muted">Experience full control and cost-efficiency</p>
            </div>
            <Row className="g-4">
              {[
                { icon: <Clock className="text-primary" />, title: "No waiting", desc: "Immediate access to machines" },
                { icon: <Tag className="text-danger" />, title: "Cost-effective", desc: "Most affordable wash option" },
                { icon: <Settings className="text-success" />, title: "Full control", desc: "Wash exactly how you like" },
                { icon: <Zap className="text-warning" />, title: "Quick service", desc: "Done in just 45 minutes" }
              ].map((item, i) => (
                <Col key={i} md={3}>
                  <motion.div 
                    whileHover={{ y: -10 }}
                    className="p-4 text-center rounded-lg shadow-sm border border-light h-100"
                  >
                    <div className="mx-auto mb-3 bg-light p-3 rounded-circle d-inline-block">{item.icon}</div>
                    <h5 className="fw-bold mb-2">{item.title}</h5>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>

          {/* How It Works Section */}
          <div className="my-5 py-5 border-top border-light">
            <div className="text-center mb-5">
              <h2 className="display-6 fw-bold gradient-text">How It Works</h2>
              <p className="text-muted">Simple 5-step process</p>
            </div>
            <Row className="g-4">
              {[
                { step: "1", title: "Walk in", desc: "Visit our center" },
                { step: "2", title: "Load clothes", desc: "Up to 8kg machines" },
                { step: "3", title: "Add detergent", desc: "Premium quality" },
                { step: "4", title: "Start machine", desc: "Choose your cycle" },
                { step: "5", title: "Done", desc: "Fresh and clean" }
              ].map((item, i) => (
                <Col key={i} xs={12} md={true}>
                  <div className="text-center">
                    <div className="mx-auto mb-3 bg-primary text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '50px', height: '50px', fontWeight: 'bold' }}>
                      {item.step}
                    </div>
                    <h5 className="fw-bold mb-1">{item.title}</h5>
                    <p className="text-muted small">{item.desc}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </div>

          {/* Pickup & Delivery Section */}
          <div className="mt-5">
            <Card className="border-0 shadow-lg rounded-lg overflow-hidden">
              <Row className="g-0">
                <Col md={4} className="bg-primary p-5 text-white d-flex flex-column justify-content-center">
                  <h2 className="fw-bold mb-4">Pickup & Delivery</h2>
                  <p className="opacity-75">We offer convenient pickup and delivery services right at your doorstep.</p>
                </Col>
                <Col md={8} className="p-4 p-lg-5">
                  <Row className="g-4">
                    {[
                      { icon: <CheckCircle className="text-success" />, title: "Free pickup", desc: "On orders above ₹350" },
                      { icon: <FastForward className="text-danger" />, title: "Express delivery", desc: "Within 5 hours" },
                      { icon: <Package className="text-primary" />, title: "Regular delivery", desc: "Within 24–48 hours" }
                    ].map((item, i) => (
                      <Col key={i} md={4}>
                        <div className="h-100 p-3 rounded-lg border border-light text-center">
                          <div className="mb-3">{item.icon}</div>
                          <h6 className="fw-bold mb-1">{item.title}</h6>
                          <p className="text-muted small mb-0">{item.desc}</p>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Col>
              </Row>
            </Card>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default SelfLaundryPage;
