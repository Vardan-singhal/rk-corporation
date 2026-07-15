import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Product() {
  const products = [
    {
      title: "Furniture CNC Router",
      img: "/assets/image/bg themes/Furniture-CNC-Router.png",
      link: "/product/Furniture-CNC-Router",
    },
    {
      title: "Door Cutting",
      img: "/assets/image/bg themes/Door-Cutting-CNC-Router.png",
      link: "/product/Door-Cutting-CNC-Router",
    },
    {
      title: "Mini CNC Router",
      img: "/assets/image/bg themes/cnc-stone-router-1325.png",
      link: "/product/Mini-CNC-Router",
    },
    {
      title: " Door ATC CNC Router",
      img: "/assets/image/bg themes/Door-ATC-CNC-Routers.png",
      link: "/product/Door-ATC-CNC-Routers",
    },
    {
      title: "3D Stone CNC Router",
      img: "/assets/image/product category/Stone-3D-CNC-Machine.png",
      link: "/product/3D-Stone-CNC-Router",
    },
    {
      title: "CNC Router",
      img: "/assets/image/bg themes/CNC-Router-With-Rotary.png",
      link: "/product/CNC-Router-With-Rotary",
    },
    {
      title: "4 Axis CNC Router",
      img: "/assets/image/bg themes/4-Axis-CNC-Router.png",
      link: "/product/4-Axis-CNC-Router",
    },
    {
      title: "CNC Router",
      img: "/assets/image/bg themes/Woodworking-CNC-Router-With-Dust-Collector-Vacuum-System-removebg-preview.png",
      link: "/product/Woodworking-CNC-Router-With-Dust-Collector-and-Vacuum-System",
    },
  ];

  return (
    <div className="bg-white p-4 sm:p-6 lg:p-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Left banner video */}
        <div className="col-span-1 sm:col-span-1 bg-[#0b1d3a] rounded-md h-64 sm:h-[465px]">
          <video
            loop
            autoPlay
            muted
            playsInline
            src="/assets/video/stone-machine2.mp4"
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        {/* Right products grid */}
        <div className="col-span-1 sm:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <div
              key={i}
              className="group bg-[#F6F9FF] border p-4 sm:p-5 text-center 
              shadow-md sm:shadow-sm 
              rounded-xl sm:rounded-none 
              hover:shadow-[0_6px_15px_rgba(0,0,0,0.9)] hover:bg-white 
              transition-all duration-300 flex flex-col justify-between h-[225px]"
            >
              {/* Product Title */}
              <div>
                <h4 className="text-sm sm:text-base font-bold">{p.title}</h4>
              </div>

              {/* Product Image + Hover Arrow below image */}
              <Link
                to={p.link}
                className="flex flex-col items-center justify-center transition-all duration-300"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-32 sm:rounded-xl sm:h-32 md:h-36 mx-auto object-contain hover:scale-105 transition-transform duration-300"
                />

                {/* Arrow icon (below image, visible on hover) */}
                <div className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-8 h-8 bg-white text-black shadow-lg rounded-full flex items-center justify-center">
                    <FaArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
