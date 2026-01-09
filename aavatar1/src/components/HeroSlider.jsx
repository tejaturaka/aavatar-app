import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const slides = [
  {
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600",
    title: "Career & Growth",
    desc: "Personalized mentorship for professionals and students."
  },
  {
    url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1600",
    title: "Spiritual Guidance",
    desc: "Finding balance and clarity through divine insight."
  },
  {
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600",
    title: "Digital Success",
    desc: "Mastering the tools for the modern business world."
  }
];

export default function HeroSlider() {
  return (
    <div className="w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 5000 }}
        pagination={{ clickable: true }}
        className="h-full w-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i} className="relative">
            <img src={slide.url} className="w-full h-full object-cover" alt={slide.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-12">
              <div className="text-white">
                <h3 className="text-4xl font-bold mb-2">{slide.title}</h3>
                <p className="text-lg text-gray-200">{slide.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}