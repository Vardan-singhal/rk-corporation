import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProductShowcase() {
  const desktopSlides = [
    { id: 1, img: "/assets/image/banner/Stone-CNC-Router-Machine(4-head).jpg" },
    { id: 2, img: "/assets/image/banner/scnc-banner.jpg" },
    { id: 3, img: "/assets/image/banner/Stone-CNC-Router-Model-No.2536.jpg" },
  ];

  const mobileSlides = [
    { id: 1, img: "/assets/image/banner/mobile-Stone-CNC-Router-Machine(4-head).jpg" },
    { id: 2, img: "/assets/image/banner/mobile-Stone-CNC-Router-Model-No.2536.jpg" },
    { id: 3, img: "/assets/image/banner/cnc-MOBILE-VIEW-banner2.jpg" },
  ];

  const [currentDesktop, setCurrentDesktop] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState(1);

  // Desktop auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentDesktop((prev) => (prev + 1) % desktopSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [desktopSlides.length]);

  const prevSlideDesktop = () => {
    setDirection(-1);
    setCurrentDesktop((prev) => (prev - 1 + desktopSlides.length) % desktopSlides.length);
  };

  const nextSlideDesktop = () => {
    setDirection(1);
    setCurrentDesktop((prev) => (prev + 1) % desktopSlides.length);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section className="container mx-auto px-4 md:px-6 py-2">
      {/* ---------------- Desktop Banner ---------------- */}
      <div className="hidden md:grid grid-cols-3 gap-6">
        <div
          className="md:col-span-2 relative overflow-hidden"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <AnimatePresence custom={direction}>
            <motion.img
              key={desktopSlides[currentDesktop].id}
              src={desktopSlides[currentDesktop].img}
              alt={`Slide ${currentDesktop + 1}`}
              className="w-full h-[390px] rounded-sm object-fill absolute top-0 left-0"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </AnimatePresence>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {desktopSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentDesktop ? 1 : -1);
                  setCurrentDesktop(index);
                }}
                className={`w-2.5 h-2.5 rounded-sm ${
                  currentDesktop === index ? "bg-yellow-400" : "bg-[#2457AA]"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          {hovered && (
            <>
              <button
                onClick={prevSlideDesktop}
                className="absolute top-1/2 left-3 -translate-y-1/2 bg-white text-black p-2 rounded-full z-10"
              >
                &#10094;
              </button>
              <button
                onClick={nextSlideDesktop}
                className="absolute top-1/2 right-3 -translate-y-1/2 bg-white text-black p-2 rounded-full z-10"
              >
                &#10095;
              </button>
            </>
          )}
        </div>

        {/* Right Video (Desktop Only) */}
        <div className="bg-white max-h-[390px] rounded-sm flex flex-col justify-between md:block hidden">
          <video
            loop
            autoPlay
            muted
            src="/assets/video/stone-machine1.mp4"
            className="h-full w-full rounded-sm object-fill"
          ></video>
        </div>
      </div>

      {/* ---------------- Mobile Swiper ---------------- */}
      <div className="md:hidden relative overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          className="rounded-sm"
        >
          {mobileSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <img
                src={slide.img}
                alt={`Slide ${slide.id}`}
                className="w-full h-[280px] object-fill rounded-xl"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
