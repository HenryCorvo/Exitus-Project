import React, { useEffect } from 'react';
import './vilaPage.css';
import Footer from '../components/Footer.jsx';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import vila1 from '../assets/img/vila1.jpg';
import vila2 from '../assets/img/vila2.jpg';
import vila3 from '../assets/img/vila3.jpg';

export default function VillaOffice() {
  useEffect(() => {
    const logoinFooter = () => {
      window.location.href = 'https://www.exitus.com';
    };
    const instaFooter = () => {
      window.location.href = 'https://www.instagram.com/exitus_empreendedorismo';
    };
    const wttFooter = () => {
      window.location.href = 'https://wa.me/5513996516650';
    };

    document.querySelector('.logoFooter')?.addEventListener('click', logoinFooter);
    document.querySelector('.instagram')?.addEventListener('click', instaFooter);
    document.querySelector('.whatsapp')?.addEventListener('click', wttFooter);

    return () => {
      document.querySelector('.logoFooter')?.removeEventListener('click', logoinFooter);
      document.querySelector('.instagram')?.removeEventListener('click', instaFooter);
      document.querySelector('.whatsapp')?.removeEventListener('click', wttFooter);
    };
  }, []);

  return (
    <div className="villa-page">
      <header>
        <a href="/" className="nameInHeader">
          <img src="/img/nameHeader.svg" alt="logoExitusHeader" />
        </a>
      </header>

      <section className="vila-hero">
        <div className="vila-hero-content">
          <h1>VILA SÃO FRANCISCO</h1>
          <p>Seu novo lar espera por você!</p>
        </div>
      </section>

      {/* 🖼️ Carrossel */}
      <section className="vila-carousel">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 35000, disableOnInteraction: false }}
          loop
          className="vilaSwiper"
        >
          <SwiperSlide><img src={vila1} alt="Vista da vila 1" /></SwiperSlide>
          <SwiperSlide><img src={vila2} alt="Vista da vila 2" /></SwiperSlide>
          <SwiperSlide><img src={vila3} alt="Vista da vila 3" /></SwiperSlide>
        </Swiper>
      </section>

      <section className="vila">
        <img src="/img/vilaPrincipal.svg" alt="Vila Principal" className="vilaPincipal" />
      </section>

      <Footer />
    </div>
  );
}