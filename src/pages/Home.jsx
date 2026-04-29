import React from 'react';
import Hero from '../components/Hero';
import SelfLaundry from '../components/SelfLaundry';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import WhyChooseUs from '../components/WhyChooseUs';
import PickupDelivery from '../components/PickupDelivery';

const Home = () => {
  return (
    <div>
      <Hero />
      <SelfLaundry />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <PickupDelivery />
    </div>
  );
};

export default Home;
