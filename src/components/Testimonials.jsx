import React from 'react';
import { Container } from 'react-bootstrap';
import Slider from 'react-slick';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Regular Customer",
    text: "Amazing service! The 5-hour express delivery is a lifesaver for busy professionals. My clothes always come back smelling fresh and perfectly folded.",
    rating: 5
  },
  {
    name: "Priya V.",
    role: "Local Resident",
    text: "The self-laundry option is so convenient. The machines are top-notch and the place is always clean. Highly recommended!",
    rating: 5
  },
  {
    name: "Amit Patel",
    role: "Business Traveler",
    text: "Professional handling of delicate suits. I trust them with my most expensive outfits. Great attention to detail.",
    rating: 5
  }
];

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <section className="section-padding">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold">Customer Testimonials</h2>
          <p className="text-muted">What our happy clients say about us.</p>
        </div>
        <Slider {...settings} className="testimonial-slider pb-5">
          {testimonials.map((t, i) => (
            <div key={i} className="px-3">
              <div className="card-custom p-4">
                <div className="d-flex mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--accent-red)" color="var(--accent-red)" className="me-1" />
                  ))}
                </div>
                <p className="font-italic mb-4 text-muted">"{t.text}"</p>
                <div className="d-flex align-items-center">
                  <div className="bg-light rounded-circle me-3" style={{ width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '20px', fontWeight: 'bold', color: 'var(--primary-blue)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">{t.name}</h6>
                    <small className="text-muted">{t.role}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </Container>
    </section>
  );
};

export default Testimonials;
