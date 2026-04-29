import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ShoppingBag, User, Heart, Baby, Home, Sparkles, PlusCircle } from 'lucide-react';

const pricingData = [
  {
    category: "Self Laundry",
    icon: <ShoppingBag size={22} />,
    gradient: 'linear-gradient(135deg, #0B3C8C 0%, #1a56be 100%)',
    items: [
      { name: "Up to 8kg", price: "₹490" },
      { name: "Below 4kg", price: "₹350" }
    ],
    highlight: true
  },
  {
    category: "General Laundry",
    icon: <Sparkles size={22} />,
    gradient: 'linear-gradient(135deg, #E63946 0%, #f25c66 100%)',
    items: [
      { name: "Wash & Fold", price: "₹80 / kg" },
      { name: "Wash & Iron", price: "₹129 / kg" },
      { name: "Premium Laundry", price: "₹170 / kg" }
    ]
  },
  {
    category: "Men's Wear",
    icon: <User size={22} />,
    gradient: 'linear-gradient(135deg, #2D3436 0%, #636E72 100%)',
    items: [
      { name: "Shirt / T-shirt / Pant", price: "₹50" },
      { name: "Shorts / Track", price: "₹35" },
      { name: "Vest", price: "₹20" },
      { name: "Doctor Coat", price: "₹75" }
    ]
  },
  {
    category: "Women's Wear",
    icon: <Heart size={22} />,
    gradient: 'linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%)',
    items: [
      { name: "Cotton Saree", price: "₹130" },
      { name: "Chudi Top / Bottom", price: "₹50" },
      { name: "Shawl", price: "₹20" },
      { name: "Plain Skirt", price: "₹50" }
    ]
  },
  {
    category: "Kids Wear",
    icon: <Baby size={22} />,
    gradient: 'linear-gradient(135deg, #FD9644 0%, #FEB139 100%)',
    items: [
      { name: "Kids Wear", price: "₹30–40" },
      { name: "Fancy Dress (Steam)", price: "₹15" },
      { name: "Fancy Dress (Dry Clean)", price: "₹100" }
    ]
  },
  {
    category: "Household Items",
    icon: <Home size={22} />,
    gradient: 'linear-gradient(135deg, #20BF6B 0%, #26DE81 100%)',
    items: [
      { name: "Bedsheet", price: "₹60–100" },
      { name: "Quilt", price: "₹150–175" },
      { name: "Curtains", price: "₹250–800" }
    ]
  },
  {
    category: "Wedding Wear",
    icon: <Sparkles size={22} />,
    gradient: 'linear-gradient(135deg, #8E44AD 0%, #9B59B6 100%)',
    items: [
      { name: "Sherwani", price: "₹300–1500" },
      { name: "Lehenga", price: "₹300–3000" }
    ]
  },
  {
    category: "Additional Services",
    icon: <PlusCircle size={22} />,
    gradient: 'linear-gradient(135deg, #4B6584 0%, #778CA3 100%)',
    items: [
      { name: "Express Service", price: "2× Charges" },
      { name: "Premium Packing", price: "₹10 / pc" },
      { name: "Starch", price: "₹10 Extra" }
    ],
    isNote: true
  }
];

const Pricing = () => {
  return (
    <section className="section-padding bg-light" id="pricing">
      <Container>
        <div className="text-center mb-5">
          <motion.h6 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-uppercase fw-bold text-accent mb-2" 
            style={{ color: 'var(--accent-red)', letterSpacing: '2px' }}
          >
            Transparent Pricing
          </motion.h6>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="display-5 fw-bold mb-3 gradient-text"
          >
            Laundry Rates
          </motion.h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Choose from our specialized cleaning services with clear, upfront costs.
          </p>
        </div>

        <Row className="g-4">
          {pricingData.map((section, index) => (
            <Col key={index} lg={4} md={6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="h-100"
              >
                <Card className="border-0 shadow-sm h-100 overflow-hidden">
                  <div className="p-3 d-flex align-items-center gap-3 text-white" style={{ background: section.gradient }}>
                    <div className="bg-white bg-opacity-25 p-2 rounded-circle d-flex align-items-center justify-content-center">
                      {section.icon}
                    </div>
                    <h5 className="mb-0 fw-bold">{section.category}</h5>
                    {section.highlight && <Badge bg="light" text="primary" className="ms-auto">TOP PICK</Badge>}
                  </div>
                  <Card.Body className="p-4">
                    <div className="d-flex flex-column gap-3">
                      {section.items.map((item, i) => (
                        <div key={i} className="d-flex justify-content-between align-items-center">
                          <span className={`${section.isNote ? 'text-muted italic' : 'text-dark fw-medium'}`}>
                            {item.name}
                          </span>
                          <span className={`fw-bold ${section.isNote ? 'text-danger' : 'text-primary'}`}>
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                    {section.category === "Self Laundry" && (
                      <div className="mt-4 pt-3 border-top border-light">
                        <small className="text-muted d-block text-center italic">Includes premium detergent & softener</small>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <div className="mt-5 p-4 bg-white rounded-lg shadow-sm text-center border-accent" style={{ borderLeft: '4px solid var(--accent-red)' }}>
          <p className="mb-0 text-muted">
            <strong>Note:</strong> All prices are subject to change. For bulk orders or commercial laundry services, please contact us for special quotes.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Pricing;
