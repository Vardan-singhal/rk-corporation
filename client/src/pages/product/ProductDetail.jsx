import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { getProductById } from "../../services/productService";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEnquiryOpen, setEnquiryOpen] = useState(false);
  const [imagePosition, setImagePosition] = useState("relative");
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const detailsRef = useRef(null);
  const [imageWidth, setImageWidth] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error("Failed to load product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current || !imageRef.current || !detailsRef.current) return;

      const contentTop = contentRef.current.getBoundingClientRect().top;
      const contentBottom = contentRef.current.getBoundingClientRect().bottom;
      const imageHeight = imageRef.current.offsetHeight;
      const detailsHeight = detailsRef.current.offsetHeight;

      if (!imageWidth) {
        setImageWidth(imageRef.current.offsetWidth);
      }

      if (imageHeight < detailsHeight) {
        if (contentTop <= 0 && contentBottom >= imageHeight + 100) {
          setImagePosition("fixed");
        } else {
          setImagePosition("relative");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [imageWidth]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-6">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Product Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            Sorry, the product you're looking for doesn't exist or may have been
            moved.
          </p>
          <Link
            to="/productmain"
            className="inline-block px-6 py-3 bg-[#2457AA] text-white font-medium rounded-lg hover:bg-[#1e4a8e] transition"
          >
            Back to All Products
          </Link>
        </div>
      </div>
    );
  }

  const excludedKeys = [
    "id",
    "name",
    "image",
    "generalUse",
    "productType",
    "categoryId",
    "categoryName",
  ];

  const cleanValue = (value) => {
    if (typeof value === "string") {
      return value
        .replace(/High Power/gi, "Reliable Industrial Performance")
        .replace(/Secure Power/gi, "Reliable Industrial Performance");
    }
    return value;
  };

  const specifications = Object.fromEntries(
    Object.entries(product).filter(([key, value]) => {
      return !excludedKeys.includes(key) && value !== null && value !== "";
    })
  );

  const renderSpecificationValue = (value) => {
    value = cleanValue(value);
    if (Array.isArray(value)) {
      if (typeof value[0] === "object" && value[0] !== null) {
        return value.map((item) => Object.values(item).join(": ")).join(", ");
      }
      return value.join(", ");
    }
    if (typeof value === "object" && value !== null) {
      return (
        <div className="mt-2 space-y-1">
          {Object.entries(value).map(([key, val]) => (
            <div key={key} className="flex justify-between">
              <span className="text-xs font-medium text-gray-500 capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()}:
              </span>
              <span className="text-gray-800 text-sm">
                {renderSpecificationValue(val)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return value;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div
          ref={contentRef}
          className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Product Image Section */}
            <div className="w-full lg:w-1/2 p-4 sm:p-6 bg-gray-100">
              <div
                ref={imageRef}
                className={`${
                  imagePosition === "fixed" ? "lg:fixed lg:top-4" : ""
                }`}
                style={
                  imagePosition === "fixed" && imageWidth
                    ? { width: imageWidth }
                    : {}
                }
              >
                <div className="rounded-lg sm:rounded-xl overflow-hidden shadow-md group">
                  <img
                    src={`${API_ORIGIN}${product.image}`}
                    alt={product.name}
                    className="w-full h-auto max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/600x400?text=Image+Not+Available";
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Product Details Section */}
            <div ref={detailsRef} className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8">
              <div className="mb-3 sm:mb-4">
                <span className="inline-block px-2 sm:px-3 py-1 bg-red-100 text-red-700 text-xs sm:text-sm font-semibold rounded-full">
                  {product.productType || "Machine"}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
                {cleanValue(product.name)}
              </h1>

              {(product.generalUse || product.description) && (
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">
                    Product Description
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {cleanValue(
                      product.generalUse ||
                        product.description ||
                        "Comprehensive details about this high-quality industrial equipment."
                    )}
                  </p>
                </div>
              )}

              {Object.keys(specifications).length > 0 && (
                <div className="mb-6 sm:mb-8">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 pb-2 border-b border-gray-200">
                    Technical Specifications
                  </h2>

                  <div className="w-full overflow-hidden rounded-lg border border-gray-200">
                    <table className="w-full">
                      <tbody className="divide-y divide-gray-200">
                        {Object.entries(specifications).map(([key, value]) => (
                          <tr
                            key={key}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium text-gray-700 capitalize whitespace-nowrap w-2/5 bg-gray-50">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </td>
                            <td className="px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-900 font-medium">
                              {renderSpecificationValue(value)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-center mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
                <Link
                  to="/productmain"
                  className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors px-3 sm:px-4 py-2 text-sm sm:text-base w-full sm:w-auto justify-center sm:justify-start"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  Back to Products
                </Link>

                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="px-6 sm:px-8 py-2 sm:py-3 bg-red-600 text-white font-bold rounded-lg shadow-md hover:bg-red-700 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto text-sm sm:text-base text-center"
                >
                  Send Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      {isEnquiryOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setEnquiryOpen(false)}
          ></div>

          <div className="relative bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-2xl max-w-sm sm:max-w-md w-full p-4 sm:p-5 z-10 border border-gray-200 h-auto">
            <button
              onClick={() => setEnquiryOpen(false)}
              className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-red-600 hover:scale-110 transition-all duration-200 border border-gray-200 text-sm"
            >
              ✕
            </button>

            <div className="text-center mb-4">
              <div className="w-9 h-9 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900 mb-0.5">
                Enquire About
                <span className="text-red-600 block text-xs mt-0.5">
                  {cleanValue(product.name)}
                </span>
              </h2>
              <p className="text-gray-600 text-[11px]">
                We'll get back within 24 hours
              </p>
            </div>

            <form
              action="https://formsubmit.co/rkgroupcnc@gmail.com"
              method="POST"
              target="_blank"
              className="space-y-3"
            >
              <input
                type="hidden"
                name="_subject"
                value={`New Enquiry for ${product.name}`}
              />
              <input type="hidden" name="_captcha" value="false" />

              <div className="grid grid-cols-1 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500 bg-white/80 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500 bg-white/80 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Enter your company name"
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500 bg-white/80 transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500 bg-white/80 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-700 mb-0.5">
                  Message / Requirements
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your requirements..."
                  className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500 bg-white/80 resize-none"
                  rows="2"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-2.5 rounded-lg font-semibold text-xs shadow-md hover:shadow-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center group"
              >
                <span>Submit Enquiry</span>
                <svg
                  className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-0.5 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>

              <p className="text-[10px] text-gray-500 text-center mt-2 leading-tight">
                By submitting, you agree to our privacy policy
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}