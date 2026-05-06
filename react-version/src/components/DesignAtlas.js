import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './DesignAtlas.css';

const DesignAtlas = () => {
  const themes = [
    { name: 'Coastal Serenity', image: 'assets/images/atlas-coastal.jpg' },
    { name: 'Art Deco Fusion', image: 'assets/images/atlas-artdeco.jpg' },
    { name: 'Minimalist Luxury', image: 'assets/images/atlas-minimalist.jpg' },
    { name: 'Ethnic Revival', image: 'assets/images/atlas-ethnic.jpg' },
    { name: 'Contemporary Grandeur', image: 'assets/images/atlas-contemporary.jpg' }
  ];

  return (
    <section className="design-atlas">
      <div className="container">
        <h2 className="section-title-center">Design Atlas by Gauri Khan</h2>
        <p className="subhead-center">
          Themes curated by our Global Design Advisor, Gauri Khan, translated into<br />
          immersive design inspirations for modern Indian homes.
        </p>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 }
          }}
          className="atlas-swiper"
        >
          {themes.map((theme, index) => (
            <SwiperSlide key={index}>
              <div className="atlas-slide">
                <img src={theme.image} alt={theme.name} />
                <div className="atlas-caption">{theme.name}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default DesignAtlas;