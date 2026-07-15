import React, { useState, useEffect } from "react";
import { getGalleryItems } from "../../services/galleryService";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("images");
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getGalleryItems();
        setAllItems(data);
      } catch (err) {
        console.error("Failed to load gallery items:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const images = allItems.filter((item) => item.mediaType === "image");
  const videos = allItems.filter((item) => item.mediaType === "video");

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center">
      {/* Banner Section */}
      <div className="w-full relative mb-6">
        <img
          src="/assets/image/banner/rk-gallery.jpg"
          alt="Gallery Banner"
          className="hidden sm:block w-full h-auto object-cover"
        />
        <img
          src="/assets/image/banner/Gallery-mobile-view.jpg"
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

      {loading ? (
        <p className="text-center text-gray-500 mb-6">Loading gallery...</p>
      ) : activeTab === "images" ? (
        <section className="w-full max-w-7xl px-8 mb-6">
          {images.length === 0 ? (
            <p className="text-center text-gray-500">No images uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {images.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                >
                  <img
                    src={`${API_ORIGIN}${item.image}`}
                    alt={item.title}
                    className="w-full h-48 md:h-56 object-cover"
                  />
                  <div className="bg-gray-700/60 text-white text-center py-3 h-16 text-sm md:text-base font-medium">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="w-full max-w-7xl px-4 sm:px-8 lg:px-32 mb-6">
          {videos.length === 0 ? (
            <p className="text-center text-gray-500">No videos uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
              {videos.map((video) => (
                <div
                  key={video._id}
                  className="relative h-[200px] sm:h-[250px] md:h-[300px] lg:h-[370px] w-full max-w-[310px] rounded-md shadow-lg overflow-hidden"
                >
                  <video
                    className="absolute object-fill top-0 left-0 w-full h-full"
                    src={`${API_ORIGIN}${video.image}`}
                    title={video.title}
                    controls
                    loop
                  ></video>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default Gallery;