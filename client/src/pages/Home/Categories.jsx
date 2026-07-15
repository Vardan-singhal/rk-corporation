import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const [activeCategory, setActiveCategory] = useState("Stone CNC Router");
  const navigate = useNavigate();

  const categories = [
    "Stone CNC Router",
    "Wood Engraving CNC Router",
    "Metal CNC Router",
  ];

  const categoryProducts = {
    "Stone CNC Router": [
      {
        name: "Stone cnc router machine 4 head",
        img: "/assets/image/product category/Stone-cnc-router-machine4-head.png",
        link: "/product/Stone-cnc-router-machine-4head",
      },
      {
        name: "Stone cnc router machine model 2036",
        img: "/assets/image/product category/Stone-cnc-router-machine-model-2036.png",
        link: "/product/Stone-cnc-router-machine-model-2036",
      },
      {
        name: "Stone cnc router model 2536 single head",
        img: "/assets/image/product category/Stone-cnc-router_model-no-2536-single-head.png",
        link: "/product/Stone-cnc-router-model-2536-single-head",
      },
      {
        name: "Stone profile cutting machine",
        img: "/assets/image/product category/Stone-profile-cutting-machine.png",
        link: "/product/Stone-Profile-Cutting-Machine",
      },
      {
        name: "Stone cnc router machine",
        img: "/assets/image/product category/Stone-CNC-Router-Machine.png",
        link: "/product/Stone-CNC-Router-Machine",
      },
    ],
    "Wood Engraving CNC Router": [
      {
        name: "CNC Rotary Machine",
        img: "/assets/image/product category/CNC-Rotary-Machine1.jpg",
        link: "/product/CNC-Rotary-Machine",
      },
      {
        name: "Wood Engraving CNC Router Machine",
        img: "/assets/image/bg themes/Wood-Engraving-CNC-Router-Machine.png",
        link: "/product/Wood-Engraving-CNC-Router-Machine",
      },
      {
        name: "Wood auto tools changer cnc router machine multi",
        img: "/assets/image/product category/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
        link: "/product/Wood-Auto-Tools-Changer-CNC-Router-Machine-Multi",
      },
      {
        name: "Wood CNC Router",
        img: "/assets/image/bg themes/Wood-CNC-Router.png",
        link: "/product/Wood-CNC-Router",
      },
      {
        name: "Wood cnc router model no 1325",
        img: "/assets/image/product category/Wood-cnc-route-model-no-1325.png",
        link: "/product/Wood-CNC-Router-Model-No-1325",
      },
    ],
    "Metal CNC Router": [
      {
        name: "Metal engraving cnc model 4040",
        img: "/assets/image/product category/Metal-engraving-cnc-model-4040.png",
        link: "/product/Metal-Engraving-CNC-Model-4040",
      },
      {
        name: "Metal Engraving CNC Model 6090",
        img: "/assets/image/product category/Metal-engraving-cnc-machine-model-6090.png",
        link: "/product/Metal-Engraving-CNC-Model-6090",
      },
      {
        name: "Granite CNC Router",
        img: "/assets/image/product category/Granite-CNC-Router.png",
        link: "/product/Granite-CNC-Router",
      },
      {
        name: "Metal Cutting CNC Router",
        img: "/assets/image/bg themes/Metal-Cutting-CNC-Router.png",
        link: "/product/Metal-Cutting-CNC-Router",
      },
      {
        name: "Metal Laser Machine",
        img: "/assets/image/product category/Metal-Laser-Machine.png",
        link: "/product/Metal-Laser-Machine",
      },
    ],
  };

  const renderProductCards = (products) => (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-14 justify-items-center">
      {products.map((product, index) => (
        <div
          key={index}
          className="bg-white border shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer sm:w-60 w-44 rounded-md"
          onClick={() => navigate(product.link)}
        >
          <div className="bg-[#F6F9FF] border-b flex justify-center items-center h-44 sm:h-52 md:h-56">
            <img
              src={product.img}
              alt={product.name}
              className="p-2 object-contain h-full w-full transform transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="p-3 text-center">
            <h3 className="text-md text-gray-800">{product.name}</h3>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-gray-50 py-4 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <span className="relative inline-block">
              <span className="w-4 h-4 bg-blue-600 rounded-full inline-block"></span>
              <span className="w-4 h-4 border-2 border-yellow-400 rounded-full inline-block absolute -top-3 -right-2"></span>
            </span>
            <h1 className="text-4xl font-bold text-gray-800 ml-2">
              Our Categories
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Explore our premium CNC Routers designed for stone, wood, metal, and acrylic industries.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10">
          {/* ✅ Mobile scroll only */}
          <div className="flex flex-wrap sm:flex-wrap justify-center gap-4 sm:gap-6 px-2 overflow-x-auto sm:overflow-visible whitespace-nowrap scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex-shrink-0 px-6 py-3 rounded-full text-base font-medium transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#2457AA] to-[#3C7DD9] text-white shadow-md scale-105"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        {renderProductCards(categoryProducts[activeCategory])}
      </div>
    </div>
  );
};

export default Categories;
