import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";

export default function TopSellingProducts() {
  const products = [
    {
      title: "Stone CNC Router",
      img: "/assets/image/bg themes/Stone-CNC-Router.png",
      link: "/product/Stone-CNC-Router-2",
    },
    {
      title: "Stone cnc router model 2536 single head ",
      img: "/assets/image/product category/Stone-cnc-router_model-no-2536-single-head.png",
      link: "/product/Stone-cnc-router-model-2536-single-head",
    },
    {
      title: "Glass Engraving CNC Machine",
      img: "/assets/image/bg themes/Glass-Engraving-CNC-Machine.png",
      link: "/product/Glass-Engraving-CNC-Machine",
    },
    {
      title: "Stone CNC Router Machine",
      img: "/assets/image/bg themes/Stone-Engraving-Machine.png",
      link: "/product/Stone-CNC-Router-Machine",
    },
    {
      title: "Metal Cutting CNC Router",
      img: "/assets/image/bg themes/Metal-Cutting-CNC-Router.png",
      link: "/product/Metal-Cutting-CNC-Router",
    },
    {
      title: "Stone cnc router machine 4-head",
      img: "/assets/image/product category/Stone-cnc-router-machine4-head.png",
      link: "/product/Stone-cnc-router-machine-4head",
    },
    {
      title: "Door Cutting CNC Router",
      img: "/assets/image/bg themes/Door-Cutting-CNC-Router.png",
      link: "/product/Door-Cutting-CNC-Router",
    },
    {
      title: "Furniture cnc router",
      img: "/assets/image/bg themes/Furniture-CNC-Router.png",
      link: "/product/Furniture-CNC-Router",
    },
    {
      title: "Stone cnc router machine model-2036",
      img: "/assets/image/product category/Stone-cnc-router-machine-model-2036.png",
      link: "/product/Stone-cnc-router-machine-model-2036",
    },
    {
      title: "Stone profile cutting machine",
      img: "/assets/image/product category/Stone-profile-cutting-machine.png",
      link: "/product/Stone-Profile-Cutting-Machine",
    },
  ];

  return (
    <section className="py-6 bg-[#F9FBFF]">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12 px-4 sm:px-6">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2 text-[#0b1d3a]">
          <span className="relative inline-block">
            <span className="w-4 h-4 bg-blue-600 rounded-full inline-block"></span>
            <span className="w-4 h-4 border-2 border-yellow-400 rounded-full inline-block absolute -right-1.5"></span>
          </span>
          <span>Top Selling Products</span>
        </h2>
        <p className="text-gray-600 mt-3 text-sm leading-relaxed">
          Our top-selling CNC machines include high-performance stone routers,
          precision wood engraving routers, and durable metal cutting routers —
          designed to deliver efficiency and accuracy across industries.
        </p>
      </div>

      {/* Swiper Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <Swiper
          modules={[Navigation]}
          navigation
          loop
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 5 },
          }}
          className="pb-10"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index}>
              <Link to={product.link}>
                <div className="group bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex flex-col h-[230px] cursor-pointer">
                  {/* Image Section */}
                  <div className="h-[180px] flex items-center justify-center p-1 bg-[#f8fafc] overflow-hidden">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Bottom Info */}
                  <div className="h-[40px] flex items-center border-t justify-center bg-white rounded-b-2xl">
                    <p className="text-black font-semibold text-xs  md:text-sm text-center px-1 leading-tight">
                      {product.title}
                    </p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Styling */}
        <style>{`
          .swiper-button-prev,
          .swiper-button-next {
            color: black;
            transition: all 0.3s ease;
          }
          .swiper-button-prev:hover,
          .swiper-button-next:hover {
            color: #0b1d3a;
          }
          .swiper-button-next::after,
          .swiper-button-prev::after {
            font-size: 15px;
            font-weight: bold;
          }
        `}</style>
      </div>
    </section>
  );
}
