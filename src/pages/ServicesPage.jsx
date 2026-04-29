import React from 'react';
import { Container } from 'react-bootstrap';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import bannerImg from '../assets/banner_services.png';

const ServicesPage = () => {
  return (
    <div>
      <div 
        className="position-relative"
        style={{
          width: '100%',
          height: '40vh',
          minHeight: '350px',
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="banner-overlay">
          <h1 className="display-4 fw-bold text-white text-center" style={{ textShadow: '2px 4px 10px rgba(0,0,0,0.3)' }}>
            Our Services
          </h1>
        </div>
      </div>
      
      {/* Remove extra container to let Services component handle its own dark background & padding */}
      <Services />
      
      <div className="py-5 bg-white">
        <WhyChooseUs />
      </div>
    </div>
  );
};

export default ServicesPage;
