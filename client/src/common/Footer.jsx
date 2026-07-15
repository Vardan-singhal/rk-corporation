import { Factory, MailIcon, Phone } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getFooter } from "../services/footerService";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  const [footerData, setFooterData] = useState({
    description:
      "We are a leading manufacturer of high-performance CNC Router Machines, delivering cutting-edge solutions for industries across India and abroad. With years of expertise in precision engineering, we specialize in designing and producing machines that offer superior accuracy, efficiency, and durability.",
    address:
      "Plot No. 322, Sector-Ecotech-1 Exten, Greater Noida - 201310, Uttar Pradesh, India",
    phones: ["9872563981", "9988558289"],
    email: "rkgroupcnc@gmail.com",
  });

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const data = await getFooter();

        // Only override defaults with fields that actually have content,
        // so an empty admin panel doesn't blank out the footer.
        setFooterData((prev) => ({
          description: data.description || prev.description,
          address: data.address || prev.address,
          phones: data.phones && data.phones.length ? data.phones : prev.phones,
          email: data.email || prev.email,
        }));
      } catch (err) {
        console.error("Failed to load footer data:", err);
      }
    };

    fetchFooter();
  }, []);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const products = [
    { name: "Stone CNC Router", link: "/product/Stone-CNC-Router" },
    { name: "Stone Engraving CNC Router", link: "/product/Stone-Engraving-CNC-Router" },
    { name: "Wood Engraving CNC Router", link: "/product/Wood-Engraving-CNC-Router-Machine" },
    { name: "Door Engraving CNC Router", link: "/product/Door-Engraving-CNC-Router-Machine" },
    { name: "Wood CNC router", link: "/product/Wood-CNC-Router" },
    { name: "Furniture CNC Router", link: "/product/Furniture-CNC-Router" },
  ];

  return (
    <footer
      className="pt-6 pb-2"
      style={{
        backgroundImage: "url('/assets/image/bg themes/banner.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "400px",
      }}
    >
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed right-4 sm:right-8 bottom-4 sm:bottom-8 z-50 w-12 h-12 rounded-full bg-[#2457AA] text-white shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-110 animate-bounce"
          aria-label="Scroll to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-6 animate-fadeInUp">
          {/* Company Info */}
          <div className="space-y-3 transition-transform duration-700 ease-out transform hover:scale-105">
            <img src="/assets/image/Logo_1.png" className="h-14 w-32" alt="Logo" />
            <p className="text-[#313131] leading-relaxed text-sm sm:text-base">
              {footerData.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp delay-200">
            <h4 className="text-lg font-bold text-gray-700 mb-4 sm:mb-6 pb-2 border-b border-gray-700 relative group overflow-hidden">
              QUICK LINKS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-500 group-hover:w-full"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home", link: "/" },
                { name: "About Us", link: "/about" },
                { name: "Products", link: "/productmain" },
                { name: "Contact Us", link: "/contact" },
                { name: "Blogs", link: "/blog" },
                { name: "Career", link: "/career" },
              ].map((item, index) => (
                <li
                  key={index}
                  className="transition-all duration-500 transform hover:translate-x-2"
                >
                  <Link
                    to={item.link}
                    className="text-[#313131]  flex items-center group"
                  >
                    <span className="w-1 h-1 bg-gray-500 rounded-full mr-2 transition-all duration-300 group-hover:bg-blue-400 group-hover:w-2 group-hover:h-2"></span>
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="animate-fadeInUp delay-300">
            <h4 className="text-lg font-bold text-gray-700 mb-4 sm:mb-6 pb-2 border-b border-gray-700 relative group overflow-hidden">
              OUR PRODUCTS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-400 transition-all duration-500 group-hover:w-full"></span>
            </h4>
            <ul className="space-y-3">
              {products.slice(0, 6).map((product, index) => (
                <li
                  key={index}
                  className="transition-all duration-500 transform hover:translate-x-2"
                >
                  <Link
                    to={product.link}
                    className="text-[#313131] flex items-center group"
                  >
                    <span className="w-1 h-1 bg-gray-500 rounded-full mr-2 transition-all duration-300 group-hover:bg-purple-400 group-hover:w-2 group-hover:h-2"></span>
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/productmain"
                  className="text-red-500 font-medium flex items-center group"
                >
                  <span className="mr-2">View All Products</span>
                  <span className="transform transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fadeInUp delay-500">
            <h4 className="text-lg font-bold text-gray-700 mb-4 sm:mb-6 pb-2 border-b border-gray-700 relative group overflow-hidden">
              CONTACT   US
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-500 group-hover:w-full"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:translate-x-2 transition-transform duration-500">
                <div className="flex items-center space-x-2">
                  <Factory className="text-gray-700 w-5 h-5" />
                  <h5 className="text-gray-700 font-bold">Plant 1</h5>
                </div>
                <p className="text-[#313131]">{footerData.address}</p>
              </li>

              <li className="hover:translate-x-2 transition-transform duration-500">
                <div className="flex items-center space-x-2">
                  <Phone className="text-gray-800 w-4 h-4" />
                  <h5 className="text-gray-700 font-bold">Phone</h5>
                </div>
                <p>
                  {footerData.phones.map((phone, index) => (
                    <React.Fragment key={phone}>
                      <Link to={`tel:${phone}`} className="hover:text-blue-600">
                        {phone}
                      </Link>
                      {index < footerData.phones.length - 1 && ", "}
                    </React.Fragment>
                  ))}
                </p>
              </li>

              <li className="hover:translate-x-2 transition-transform duration-500">
                <div className="flex items-start space-x-2">
                  <MailIcon className="text-gray-700 w-4 h-4 mt-1" />
                  <div>
  <h5 className="text-gray-700 font-bold">Email</h5>

  <a
    href={`mailto:${footerData.email}`}
    className="hover:text-blue-600 hover:underline text-sm"
  >
    {footerData.email}
  </a>
</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-gray-400 animate-fadeInUp delay-700">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-2 sm:gap-0">
            <p className="text-gray-500 text-xs sm:text-sm">
              &copy; {new Date().getFullYear()}{" "}
              <span className="text-red-500">R K CORPORATION</span> All Rights
              Reserved.
            </p>
            <p className="text-gray-500 text-sm">
  Designed & Developed By{" "}

  <a
    href="https://www.jaikviktechnology.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-red-500 hover:text-red-600"
  >
    Jaikvik Technology India Pvt Ltd
  </a>
</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(40px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-700 { animation-delay: 0.7s; }
      `}</style>
    </footer>
  );
};

export default Footer;