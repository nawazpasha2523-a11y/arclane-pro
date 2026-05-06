import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './Transformations.css';

const Transformations = () => {
  const transformations = [
    {
      client: 'Shaswat Koul',
      location: 'Bengaluru HSR',
      details: '3BHK (1550 sqft)',
      beforeImage: 'assets/images/before-shaswat.jpg',
      afterImage: 'assets/images/after-shaswat.jpg'
    },
    {
      client: 'Madhumita Arora',
      location: 'Bengaluru HRBR',
      details: '4BHK (Villa) (3640 sqft)',
      beforeImage: 'assets/images/before-madhumita.jpg',
      afterImage: 'assets/images/after-madhumita.jpg'
    },
    {
      client: 'Mehreen Pirzada',
      location: 'Mumbai',
      details: '3BHK Premium',
      beforeImage: 'assets/images/before-mehreen.jpg',
      afterImage: 'assets/images/after-mehreen.jpg'
    }
  ];

  return (
    <section className="transformations">
      <div className="container">
        <h2 className="section-title-center">Transformations That Tell a Story</h2>
        <p className="subhead-center">
          Real homes, before and after, where thoughtful design meets celebrity-led curation<br />
          to shape how spaces are truly lived in.
        </p>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 2, spaceBetween: 40 }
          }}
          className="transform-swiper"
        >
          {transformations.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="transform-card">
                <div className="before-after-label">
                  <span>Before</span>
                  <span>After</span>
                </div>
                <div className="ba-images">
                  <img src={item.beforeImage} alt="Before" />
                  <img src={item.afterImage} alt="After" />
                </div>
                <div className="client-info">
                  Client: {item.client} | {item.location} | {item.details}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Transformations;