import React, { useState } from "react";

const categories = [
  { id: 1, title: "Stone cnc router machine 4 head", img: "/assets/image/Product/Stone-cnc-router-machine4-head.jpg" },
  { id: 2, title: "Stone cnc router machine model 2036", img: "/assets/image/Product/Stone-cnc-router-machine-model-2036.jpg" },
  { id: 3, title: "Stone cnc router model 2536 single head", img: "/assets/image/Product/Stone-cnc-router model-no-2536-single-head.jpg" },
  { id: 4, title: "Wood cnc router machine multi head", img: "/assets/image/Product/Wood-cnc-router-machine-multi-head.jpg" },
  { id: 5, title: "Stone profile cutting machine", img: "/assets/image/Product/Stone-profile-cutting-machine.jpg" },
  { id: 6, title: "Wood auto tools changer cnc router machine multi", img: "/assets/image/Product/Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png" },
  { id: 7, title: "Wood cnc router model 1325", img: "/assets/image/Product/Wood-cnc-route-model-no-1325.jpg"},
  { id: 8, title: "Metal engraving cnc model 4040", img: "/assets/image/Product/Metal-engraving-cnc-model-4040.jpg" },
   { id: 9, title: "Metal engraving cnc machine model 6090", img: "/assets/image/Product/Metal-engraving-cnc-machine-model-6090.jpg" },
  { id: 10, title: "Pattern cnc router machine model 1325", img: "/assets/image/Product/Pattern-cnc-router-machine-model-1325.png" },
  { id: 11, title: "Cnc router machine model 1325 with rotary axis", img: "/assets/image/Product/Cnc-router-machine-model-no-1325-with-rotary-axis.jpg"},
  { id: 12, title: "Stone piller carving machine model 3036", img: "/assets/image/Product/Stone-piller-carving-machine-model-no-3036.jpg" },
];
const videos = [
  { id: 1, title: "Video 1", src: "/assets/video/WhatsApp Video 2025-07-25 at 12.12.01_cf1be1d8.mp4" },
  { id: 2, title: "Video 2", src: "/assets/video/WhatsApp Video 2025-07-25 at 12.12.16_3c0b04f0.mp4" },
  { id: 3, title: "Video 3", src: "/assets/video/WhatsApp Video 2025-07-25 at 12.37.38_662bd82d.mp4" },
  { id: 4, title: "Video 4", src: "/assets/video/WhatsApp Video 2025-07-25 at 12.38.38_aa5a5dbf.mp4" },
];

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("images");

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center">
      
      {/* Banner Section */}
      <div className="w-full relative mb-6">
        {/* Desktop Banner */}
        <img
          src="/assets/image/banner/rk-gallery.jpg"
          alt="Gallery Banner"
          className="hidden sm:block w-full h-auto object-cover"
        />
        {/* Mobile Banner */}
        <img
          src="/assets/image/banner/Gallery-mobile-view.jpg" // replace with your mobile banner path
          alt="Gallery Mobile Banner"
          className="block sm:hidden w-full h-[250px] object-fill"
        />
      </div>

      {/* Tabs */}
      <div className="flex mb-6">
        <button
          onClick={() => setActiveTab("images")}
          className={`px-12 py-3  rounded-tl-md rounded-bl-md font-medium transition ${
            activeTab === "images"
              ? "bg-[#DC2626] text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Images
        </button>
        <button
          onClick={() => setActiveTab("video")}
          className={`px-12 py-3 rounded-tr-md rounded-br-md font-medium transition ${
            activeTab === "video"
              ? "bg-[#DC2626] text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Video
        </button>
      </div>

      {/* Heading */}
      <h2 className="text-3xl font-bold mb-8 text-center px-4">
        {activeTab === "images"
          ? "Explore Quality Through Pictures"
          : "Explore Quality Through Video"}
      </h2>

      {/* Tab Content */}
      {activeTab === "images" ? (
        // Image Section
        <section className="w-full max-w-7xl px-8 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {categories.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-48 md:h-56 object-cover"
                />
                <div className="bg-gray-700/60 text-white text-center py-3 h-16 text-sm md:text-base font-medium">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        // Video Section
        <section className="w-full max-w-7xl px-4 sm:px-8 lg:px-32 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {videos.map((video) => (
              <div
                key={video.id}
                className="relative h-[200px] sm:h-[250px] md:h-[300px] lg:h-[370px] w-full max-w-[310px] rounded-md shadow-lg overflow-hidden"
              >
                <video
                  className="absolute object-fill top-0 left-0 w-full h-full"
                  src={video.src}
                  title={video.title}
                  controls
                  loop
                ></video>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Gallery;
