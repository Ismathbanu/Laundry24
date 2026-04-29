import React from 'react';
import HowItWorks from '../components/HowItWorks';
import PickupDelivery from '../components/PickupDelivery';
import bannerImg from '../assets/banner_how_it_works.png';

const HowItWorksPage = () => {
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
        <div 
          className="text-center px-4 py-2" 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.9)', 
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid rgba(255,255,255,0.8)',
            display: 'inline-block'
          }}
        >
          <h1 className="display-5 fw-bold mb-0 px-3" style={{ color: 'var(--primary-blue)' }}>How It Works</h1>
        </div>
      </div>
      <div className="py-5">
        <HowItWorks />
        <PickupDelivery />
      </div>
    </div>
  );
};

export default HowItWorksPage;
