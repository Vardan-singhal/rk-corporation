import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const [activeCategory, setActiveCategory] = useState("Stone CNC Router");
  const navigate = useNavigate();

  const categories = [
    "Stone CNC Router",
    "Wood Engraving CNC Router",
    "Metal CNC Router",
    // "Laser Cutting Machine",
  ];

  const categoryProducts = {
    "Stone CNC Router": [
      {
        name: "Stone cnc router machine 4 head",
        img: "/assets/image/product category/Stone-cnc-router-machine4-head.png",
        link: "/product/stone015",
      },
      {
        name: "Stone cnc router machine model 2036",
        img: "/assets/image/product category/Stone-cnc-router-machine-model-2036.png",
        link: "/product/stone001",
      },
      {
        name: "Stone cnc router model 2536 single head",
        img: "/assets/image/product category/Stone-cnc-router_model-no-2536-single-head.png",
        link: "/product/stone006",
      },
      {
        name: "Stone profile cutting machine",
        img: "/assets/image/product category/Stone-profile-cutting-machine.png",
        link: "/product/stone005",
      },
      {
        name: "Stone cnc router machine",
        img: "/assets/image/product category/Stone-CNC-Router-Machine.png",
        link: "/product/stone003",
      },
    ],
    "Wood Engraving CNC Router": [
      {
        name: "Wood cnc router machine multi head",
        img: "/assets/image/product category/Wood-cnc-router-machine-multi-head.png",
        link: "product/wood002",
      },
      {
        name: "Wood Engraving CNC Router Machine",
        img: "/assets/image/bg themes/Wood-Engraving-CNC-Router-Machine.png",
        link: "/product/wood001",
      },
      {
        name: "Wood auto tools changer cnc router machine multi",
        img: "/assets/image/product category/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png",
        link: "/product/woodcnc004",
      },
      {
        name: "Wood CNC Router",
        img: "/assets/image/bg themes/Wood-CNC-Router.png",
        link: "/product/woodcnc001",
      },
      {
        name: "Wood cnc router model no 1325",
        img: "/assets/image/product category/Wood-cnc-route-model-no-1325.png",
        link: "/product/woodcnc002",
      },
    ],
    "Metal CNC Router": [
      {
        name: "Metal engraving cnc model 4040",
        img: "/assets/image/product category/Metal-engraving-cnc-model-4040.png",
        link: "/product/stone008",
      },
      {
        name: "Metal engraving cnc machine model 6090",
        img: "/assets/image/product category/Metal-engraving-cnc-machine-model-6090.png",
        link: "product/stone017",
      },
      {
        name: "Metal CNC Router Heavy Duty",
        img: "/assets/image/bg themes/Heavy-Duty-Stone-CNC-Router.png",
        link: "/product/stone006",
      },
      {
        name: "Metal CNC Router Sheet Cutting",
        img: "/assets/image/bg themes/Metal-Cutting-CNC-Router.png",
        link: "/product/metalcnc001",
      },
      {
        name: "Metal Laser Machine",
        img: "/assets/image/product category/Metal-Laser-Machine.png",
        link: "/product/metallas001",
      },
    ],
    // "Laser Cutting Machine": [
    //   {
    //     name: "Laser Cutting Machine",
    //     img: "/assets/image/bg themes/laser-cutting-machines.png",
    //     link: "/products/laser-cutting",
    //   },
    //   {
    //     name: "Laser Engraving Machine",
    //     img: "/assets/image/bg themes/Laser-Engraving-Machine.png",
    //     link: "/product/laserengraving001",
    //   },
    //   {
    //     name: "Metal Laser Machine",
    //     img: "/assets/image/bg themes/Metal-Laser-Machine.png",
    //     link: "/product/metallas001",
    //   },
    //   {
    //     name: "Acrylic Laser Cutting",
    //     img: "/assets/image/bg themes/acrylic.png",
    //     link: "/product/acrylicflame001",
    //   },
    //   {
    //     name: "Metal & Non-Metal Laser Machine",
    //     img: "/assets/image/bg themes/metal-and-non-metal-laser-cutting-machine.png",
    //     link: "/product/metallas001",
    //   },
    // ],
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
    <div className="bg-gray-50 py-6 px-4 sm:px-6 lg:px-10">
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
        <div className="flex overflow-x-auto scrollbar-hide bg-gray-200 rounded-lg mb-10 justify-start lg:ml-96 w-full lg:w-fit">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm font-medium flex-shrink-0 transition-colors
            ${
              activeCategory === category
                ? "bg-[#B91C1C] text-white"
                : "text-gray-800 hover:text-[#B91C1C]"
            }
          `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Content Area */}
        {renderProductCards(categoryProducts[activeCategory])}
      </div>
    </div>
  );
};

export default Categories;
