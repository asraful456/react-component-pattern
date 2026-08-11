import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

// Swiper CSS Styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function SlideingPage() {
  const testimonials = [
    {
      id: 1,
      quote: "I found my dream job as a Senior Engineer at a top startup within two weeks of joining HireHub. The search filters and job alerts made the process incredibly efficient.",
      name: "Sarah Chen",
      role: "Senior Software Engineer",
      rating: 5
    },
    {
      id: 2,
      quote: "As a hiring manager, HireHub has transformed our recruitment process. We reduced our time-to-hire by 60% and the quality of candidates is exceptional.",
      name: "Marcus Rodriguez",
      role: "VP of Engineering, TechFlow",
      rating: 5
    },
    {
      id: 3,
      quote: "The platform made my career transition from finance to tech seamless. The personalized recommendations were spot-on and helped me land a role I love.",
      name: "Aisha Patel",
      role: "Product Manager",
      rating: 5
    },
    {
      id: 4,
      quote: "We have posted over 50 positions on HireHub and filled every single one with outstanding talent. It is our go-to platform for all hiring needs.",
      name: "James Wright",
      role: "Head of HR, CloudPeak",
      rating: 5
    },
    {
      id: 5,
      quote: "After months of searching on other platforms, I created a HireHub profile and received three interview requests within the first week. Highly recommended.",
      name: "Elena Kowalski",
      role: "UX Designer",
      rating: 5
    },
    {
      id: 6,
      quote: "The employer dashboard gives us real-time insights into our job postings. We can see exactly how candidates interact with our listings and optimize accordingly.",
      name: "David Kim",
      role: "Talent Acquisition Lead",
      rating: 5
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100">
          TESTIMONIALS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">Success Stories</h2>
        <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm sm:text-base">
          Hear from job seekers and employers who found their perfect match on HireHub.
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative px-4 sm:px-10">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            el: '.custom-swiper-pagination',
          }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          loop={true}
          className="pb-14 !flex items-stretch"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id} className="!h-auto flex">
              <div className="bg-[#f8fafc]/80 border border-gray-200/70 rounded-3xl p-8 w-full flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300">
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1.5 mb-5 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 stroke-none" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed mb-8">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="border-t border-gray-200/60 pt-5 mt-auto">
                  <h4 className="font-bold text-gray-900 text-base">{item.name}</h4>
                  <p className="text-xs text-indigo-600 font-medium mt-1">{item.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white rounded-full border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:scale-105 active:scale-95 transition-all cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white rounded-full border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:scale-105 active:scale-95 transition-all cursor-pointer">
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Custom Pagination Bullets Container */}
        <div className="custom-swiper-pagination flex items-center justify-center gap-2 mt-4" />
      </div>

      {/* Custom Styles */}
      <style>{`
        .custom-swiper-pagination {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
        }
        .custom-swiper-pagination .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          background-color: #cbd5e1 !important;
          opacity: 1 !important;
          border-radius: 9999px !important;
          transition: all 0.3s ease !important;
          margin: 0 !important;
          cursor: pointer;
        }
        .custom-swiper-pagination .swiper-pagination-bullet-active {
          width: 24px !important;
          height: 8px !important;
          background-color: #4f46e5 !important;
          border-radius: 9999px !important;
        }
        .swiper-wrapper {
          display: flex !important;
        }
      `}</style>
    </section>
  );
}